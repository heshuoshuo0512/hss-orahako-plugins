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

export type BrutalHapticsHardwareStatus = "checking" | "native" | "web" | "no-vibrator" | "unsupported"

export interface BrutalHapticsController {
  readonly hostEnabled: ObservableSource<boolean>
  readonly hardwareStatus: ObservableSource<BrutalHapticsHardwareStatus>
  perform(effect: HapticEffect): void
  performInnerTap(): void
  setHostEnabled(enabled: boolean): void
}

const WEB_VIBRATE_PATTERNS: Readonly<Record<HapticEffect, number | number[]>> = {
  tap: 8,
  longPress: 18,
  segmentTick: 5,
  segmentFrequentTick: 3,
  toggleOn: [6, 22, 10],
  toggleOff: 7,
  gestureThresholdActivate: 10,
  gestureThresholdDeactivate: 5,
  dragStart: 9,
  gestureStart: 6,
  gestureEnd: [6, 20, 10],
  confirm: [8, 26, 14],
  reject: [14, 26, 14, 26, 18],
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

  const detectCapabilities = async (): Promise<void> => {
    try {
      const caps = haptics
        ? await haptics.getCapabilities()
        : native
          ? await getHapticsCapabilities(native)
          : null
      if (caps !== null) {
        hardwareStatus.set(caps.hasVibrator ? "native" : "no-vibrator")
        return
      }
    } catch {
      // Fall through to capability/web detection.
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
    if (haptics && !haptics.isEnabled()) return

    if (native?.isNative && native.capabilities.has(NATIVE_HAPTICS_CAPABILITY)) {
      if (haptics) {
        haptics.perform(effect)
      } else {
        void performNativeSdkHaptic(native, effect).catch(() => {})
      }
      lastTriggerAt = Date.now()
      return
    }

    if (!native?.isNative && canUseNavigatorVibrate() && !isIosTouchWeb()) {
      try {
        navigator.vibrate(WEB_VIBRATE_PATTERNS[effect])
        lastTriggerAt = Date.now()
        return
      } catch {
        // Ignore browser vibration permission restrictions.
      }
    }

    if (haptics) {
      haptics.perform(effect)
      lastTriggerAt = Date.now()
    }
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
  }
}
