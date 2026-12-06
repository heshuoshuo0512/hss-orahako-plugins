import {
  createObservableSource,
  getHapticsCapabilities,
  NATIVE_HAPTICS_CAPABILITY,
  performHaptic as performNativeSdkHaptic,
  type HapticEffect,
  type ObservableSource,
  type PluginHapticsService,
  type PluginNativeService,
} from "@orahako/sdk"
import type { BrutalHapticMode } from "./store"

export type BrutalHapticsHardwareStatus =
  | "checking"
  | "native"
  | "web"
  | "no-vibrator"
  | "unsupported"

export interface BrutalHapticsController {
  readonly hostEnabled: ObservableSource<boolean>
  readonly hardwareStatus: ObservableSource<BrutalHapticsHardwareStatus>
  perform(effect: HapticEffect): void
  performInnerTap(): void
  setHostEnabled(enabled: boolean): void
  dispose(): void
}

const WEB_VIBRATE_PATTERNS: Readonly<Record<HapticEffect, number | number[]>> = {
  tap: 10,
  longPress: 22,
  segmentTick: 7,
  segmentFrequentTick: 4,
  toggleOn: [8, 22, 12],
  toggleOff: 8,
  gestureThresholdActivate: 12,
  gestureThresholdDeactivate: 6,
  dragStart: 10,
  gestureStart: 7,
  gestureEnd: [8, 20, 12],
  confirm: [10, 26, 16],
  reject: [16, 26, 16, 26, 20],
}

function isIosTouchWeb(): boolean {
  if (typeof navigator === "undefined") return false
  const ua = navigator.userAgent || ""
  if (/iPhone|iPad|iPod/i.test(ua)) return true
  return navigator.platform === "MacIntel" && (navigator.maxTouchPoints ?? 0) > 1
}

function canUseNavigatorVibrate(): boolean {
  if (typeof navigator === "undefined" || typeof navigator.vibrate !== "function") return false
  if (typeof window === "undefined") return true
  return (
    window.matchMedia?.("(pointer: coarse)")?.matches === true || (navigator.maxTouchPoints ?? 0) > 0
  )
}

function triggerWebVibrate(effect: HapticEffect): boolean {
  if (typeof navigator === "undefined" || typeof navigator.vibrate !== "function") return false
  try {
    return navigator.vibrate(WEB_VIBRATE_PATTERNS[effect])
  } catch {
    return false
  }
}

const STATIC_TRUE_SOURCE: ObservableSource<boolean> = {
  getSnapshot: () => true,
  subscribe: () => () => {},
}

export function createBrutalHapticsController(options: {
  readonly getMode: () => BrutalHapticMode
  readonly haptics?: PluginHapticsService | undefined
  readonly native?: PluginNativeService | undefined
}): BrutalHapticsController {
  const { getMode, haptics, native } = options
  const hardwareStatus = createObservableSource<BrutalHapticsHardwareStatus>("checking")
  let lastTriggerAt = 0
  let disposed = false

  const detectCapabilities = async (): Promise<void> => {
    try {
      const caps = haptics
        ? await haptics.getCapabilities()
        : native
          ? await getHapticsCapabilities(native)
          : null
      if (disposed) return
      if (caps !== null) {
        hardwareStatus.set(caps.hasVibrator ? "native" : "no-vibrator")
        return
      }
    } catch {
      if (disposed) return
    }

    if (native?.isNative && native.capabilities.has(NATIVE_HAPTICS_CAPABILITY)) {
      hardwareStatus.set("native")
      return
    }
    if ((haptics !== undefined && isIosTouchWeb()) || canUseNavigatorVibrate()) {
      hardwareStatus.set("web")
      return
    }
    hardwareStatus.set("unsupported")
  }

  void detectCapabilities()

  const dispatchEffect = (effect: HapticEffect): void => {
    if (disposed) return
    if (haptics && !haptics.isEnabled()) return
    lastTriggerAt = Date.now()

    // On Android Native, invoke `native.haptics@1` directly so we can inspect its
    // `{ performed: boolean }` return value. On custom ROMs like vivo OriginOS where
    // `ViewCompat.performHapticFeedback` returns `false` when system touch-haptics is
    // off or when `SEGMENT_TICK`/`CONTEXT_CLICK` lacks a ROM waveform, fall back to
    // WebView `navigator.vibrate` (permitted via the APK's `android.permission.VIBRATE`).
    if (native?.isNative && native.capabilities.has(NATIVE_HAPTICS_CAPABILITY)) {
      void performNativeSdkHaptic(native, effect)
        .then((performed) => {
          if (!performed && !disposed && (!haptics || haptics.isEnabled())) {
            triggerWebVibrate(effect)
          }
        })
        .catch(() => {
          if (!disposed && (!haptics || haptics.isEnabled())) {
            triggerWebVibrate(effect)
          }
        })
      return
    }

    if (!native?.isNative && canUseNavigatorVibrate() && !isIosTouchWeb()) {
      triggerWebVibrate(effect)
      return
    }

    haptics?.perform(effect)
  }

  return {
    hostEnabled: haptics?.enabled ?? STATIC_TRUE_SOURCE,
    hardwareStatus,
    perform(effect: HapticEffect): void {
      if (getMode() === "off") return
      dispatchEffect(effect)
    },
    performInnerTap(): void {
      if (getMode() !== "all") return
      if (Date.now() - lastTriggerAt < 45) return
      dispatchEffect("tap")
    },
    setHostEnabled(enabled: boolean): void {
      haptics?.setEnabled(enabled)
    },
    dispose(): void {
      disposed = true
    },
  }
}
