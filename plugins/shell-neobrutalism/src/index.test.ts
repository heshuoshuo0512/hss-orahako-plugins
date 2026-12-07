import { describe, expect, it, vi } from "vitest"
import {
  PLUGIN_API_VERSION,
  type PluginPageContribution,
  type PluginUIServiceSnapshot,
  type RouteLocation,
  type ScheduleEffectiveSnapshot,
  type ScheduleEntry,
} from "@orahako/sdk"
import neobrutalistShellPlugin, {
  buildMobileTabs,
  buildNavGroups,
  buildNeobrutalistShellCss,
  createBrutalHapticsController,
  manifest,
  NEOBRUTAL_SHELL_ID,
  NEOBRUTAL_SHELL_PLUGIN_ID,
  neobrutalShellChildren,
  resolveActivePageForLocation,
  resolveRouteCode,
} from "./index"

import { resolveNextCourse } from "./schedule-focus"
import { HAPTIC_MODES, INK_EDITIONS, inkStore, LAYOUT_MODES, VIBE_MODES } from "./store"

type ApplyContext = Parameters<typeof neobrutalistShellPlugin.apply>[0]

function DummyIcon() {
  return null
}

describe("hss.shell.neobrutalism", () => {
  it("declares a valid API v1 independent shell manifest", () => {
    expect(manifest.id).toBe(NEOBRUTAL_SHELL_PLUGIN_ID)
    expect(manifest.name).toBe("新粗野主义界面")
    expect(manifest.version).toBe("1.0.0")
    expect(manifest.apiVersion).toBe(PLUGIN_API_VERSION)
    expect(manifest.kind).toBe("shell")
    expect(manifest.providerIndependent).toBe(true)
    expect(manifest.entry).toBe("dist/index.js")
    expect(manifest.inject).toEqual([
      "ui",
      "slots",
      "router",
      "navigation",
      "i18n",
      "storage",
      "assets",
    ])
    expect(neobrutalistShellPlugin.optionalInject).toEqual([
      "appearance",
      "haptics",
      "native",
      "packageRuntime",
      "schedule",
    ])
  })

  it("declares public shell slots and registers the isolated shell contribution", async () => {
    const declaredSlots: string[] = []
    let registeredSpec: Record<string, unknown> | undefined

    const uiState: PluginUIServiceSnapshot = {
      pages: [],
      navigation: [],
      themes: [],
      shells: [],
    }
    const location: RouteLocation = {
      pathname: "/",
      search: "",
      href: "/",
      params: {},
    }

    const ctx = {
      assets: {
        url: vi.fn((path: string) => `blob:test/${path}`),
      },
      slots: {
        getSnapshot: () => ({ declarations: [] }),
        declare: vi.fn(({ name }: { name: string }) => {
          declaredSlots.push(name)
          return () => {}
        }),
      },
      ui: {
        state: { getSnapshot: () => uiState, subscribe: () => () => {} },
        getSnapshot: () => uiState,
        registerShell: vi.fn((spec: Record<string, unknown>) => {
          registeredSpec = spec
          return () => {}
        }),
      },
      router: {
        current: { getSnapshot: () => location, subscribe: () => () => {} },
        href: vi.fn(() => "/?route=settings"),
        push: vi.fn(),
        replace: vi.fn(),
        back: vi.fn(),
        registerBackFallback: vi.fn(() => () => {}),
        registerBackGuard: vi.fn(() => () => {}),
      },
      navigation: {
        state: { getSnapshot: () => 0, subscribe: () => () => {} },
        forScope: vi.fn(() => []),
        resolve: vi.fn(),
        primary: vi.fn(),
      },
      i18n: {
        translator: vi.fn(() => (key: string) => key),
        translate: vi.fn(() => undefined),
      },
      effect: vi.fn(),
      storage: {
        local: { getItem: vi.fn(async () => null), setItem: vi.fn(), removeItem: vi.fn() },
        secure: { getItem: vi.fn(), setItem: vi.fn(), removeItem: vi.fn() },
      },
    } as unknown as ApplyContext

    await neobrutalistShellPlugin.apply(ctx, {})

    expect(declaredSlots.sort()).toEqual(Object.keys(neobrutalShellChildren).sort())
    expect(declaredSlots).toContain("shell.header.below")
    expect(declaredSlots).toHaveLength(7)
    expect(registeredSpec).toBeDefined()
    expect(registeredSpec?.id).toBe(NEOBRUTAL_SHELL_ID)
    expect(registeredSpec?.name).toBe("新粗野主义界面")
    expect(registeredSpec?.supportsThemes).toBe(false)
    expect(registeredSpec?.declareChildren).toBe(false)
  })

  it("builds numbered navigation groups, mobile keycap tabs, and route codes", () => {
    const pages: PluginPageContribution[] = [
      {
        id: "index",
        pluginId: "orahako.overview",
        route: "overview",
        title: "总览",
        primary: true,
        component: (() => null) as never,
        generation: 1,
      },
      {
        id: "index",
        pluginId: "orahako.schedule",
        route: "schedule",
        title: "日程",
        primary: true,
        mobileHeader: "compact",
        component: (() => null) as never,
        generation: 1,
      },
    ]

    const active = resolveActivePageForLocation(
      { pathname: "/", search: "?route=schedule", href: "/?route=schedule", route: "schedule", params: {} },
      pages,
      {
        resolve: (route) =>
          route === "schedule"
            ? { pluginId: "orahako.schedule", pageId: "index", source: "page" as const }
            : undefined,
        primary: () => ({
          pluginId: "orahako.overview",
          pageId: "index",
          source: "navigation" as const,
        }),
      },
      "overview"
    )

    expect(active?.pluginId).toBe("orahako.schedule")
    expect(resolveRouteCode(active)).toBe("SCHEDULE")

    const appNav = [
      {
        id: "overview",
        pluginId: "orahako.overview",
        page: "index",
        group: "main",
        primary: true,
        icon: DummyIcon,
      },
      {
        id: "schedule",
        pluginId: "orahako.schedule",
        page: "index",
        group: "main",
        primary: true,
        icon: DummyIcon,
      },
    ]

    const { navGroups } = buildNavGroups({
      appNav,
      pages,
      activePage: active,
      locale: "zh",
      groupLabel: (g) => g,
      i18n: { translate: (key: string) => key },
      formatHref: (h) => h,
      pushTarget: () => {},
    })
    expect(navGroups[0]?.items.map((i) => [i.indexCode, i.title, i.isActive])).toEqual([
      ["01", "总览", false],
      ["02", "日程", true],
    ])

    const tabs = buildMobileTabs({
      navigation: {
        forScope: ((scope: string) => (scope === "app" ? appNav : [])) as never,
      },
      pages,
      activePage: active,
      locationParams: {},
      locale: "zh",
      i18n: { translate: (key: string) => key },
      formatHref: (h) => h,
      replaceTarget: () => {},
    })
    expect(tabs.map((t) => [t.indexCode, t.label, t.isActive])).toEqual([
      ["01", "总览", false],
      ["02", "日程", true],
    ])
  })

  it("persists edition, layout, vibe, and haptics mode and migrates v1 string state", async () => {
    let saved: string | null = JSON.stringify({ version: 1, state: "bauhaus-pop" })
    const local = {
      getItem: async () => saved,
      setItem: async (_key: string, value: string) => { saved = value },
      removeItem: async () => { saved = null },
    }
    const migrated = inkStore.create({ local, secure: local })
    await expect.poll(migrated.hydrated.getSnapshot).toBe(true)
    expect(migrated.source.getSnapshot()).toEqual({
      edition: "bauhaus-pop",
      layout: "classic",
      vibe: "raw",
      haptics: "all",
    })
    migrated.actions.selectLayout("ribbon")
    migrated.actions.selectVibe("zine")
    migrated.actions.selectEdition("acid-cyber")
    migrated.actions.selectHaptics("chrome")
    await expect.poll(() => JSON.parse(saved ?? "{}").version).toBe(3)
    migrated.dispose()

    const reloaded = inkStore.create({ local, secure: local })
    await expect.poll(reloaded.hydrated.getSnapshot).toBe(true)
    expect(reloaded.source.getSnapshot()).toEqual({
      edition: "acid-cyber",
      layout: "ribbon",
      vibe: "zine",
      haptics: "chrome",
    })
    reloaded.dispose()

    expect(HAPTIC_MODES.map((m) => m.id)).toEqual(["all", "chrome", "off"])
    const css = buildNeobrutalistShellCss()
    for (const { id } of LAYOUT_MODES) {
      if (id !== "classic") expect(css).toContain(`data-nb-layout="${id}"`)
    }
    for (const { id } of VIBE_MODES) {
      if (id !== "raw") expect(css).toContain(`data-nb-vibe="${id}"`)
    }
  })

  it("adapts host PluginHapticsService + native.haptics@1 and falls back to navigator.vibrate when ROM rejects View haptics", async () => {
    let mode: "all" | "chrome" | "off" = "all"
    let hostEnabled = true
    let romAcceptsViewHaptics = true
    const nativeCalls: string[] = []
    const webVibrates: Array<number | number[]> = []

    const originalNavigator = globalThis.navigator
    Object.defineProperty(globalThis, "navigator", {
      configurable: true,
      value: {
        userAgent: "Mozilla/5.0 (Linux; Android 15; V2324A)",
        maxTouchPoints: 5,
        vibrate: (pattern: number | number[]) => {
          webVibrates.push(pattern)
          return true
        },
      },
    })

    const controller = createBrutalHapticsController({
      getMode: () => mode,
      haptics: {
        enabled: { getSnapshot: () => hostEnabled, subscribe: () => () => {} },
        isEnabled: () => hostEnabled,
        setEnabled: (next: boolean) => {
          hostEnabled = next
        },
        perform: vi.fn(),
        getCapabilities: async () => ({ hasVibrator: true }),
      },
      native: {
        isNative: true,
        platform: "android",
        capabilities: {
          has: (id: string) => id === "native.haptics@1",
          list: () => [{ id: "native.haptics", version: 1, methods: ["perform", "getCapabilities"] }],
          invoke: vi.fn(async (_id: string, method: string, payload?: { effect?: string }) => {
            if (method === "perform" && payload?.effect) {
              nativeCalls.push(payload.effect)
              return { performed: romAcceptsViewHaptics }
            }
            return { hasVibrator: true }
          }),
        },
      } as never,
    })

    await expect.poll(controller.hardwareStatus.getSnapshot).toBe("native")

    vi.useFakeTimers()
    try {
      // 1. When Android View haptics succeeds (performed: true), navigator.vibrate is NOT called
      controller.perform("segmentTick")
      controller.performInnerTap()
      await vi.runAllTimersAsync()
      expect(nativeCalls).toEqual(["segmentTick"])
      expect(webVibrates).toEqual([])

      // 2. Advance past 45ms debounce window -> inner-page mechanical tap fires
      vi.advanceTimersByTime(50)
      controller.performInnerTap()
      await vi.runAllTimersAsync()
      expect(nativeCalls).toEqual(["segmentTick", "tap"])
      expect(webVibrates).toEqual([])

      // 3. On vivo OriginOS where ViewCompat.performHapticFeedback returns performed: false,
      //    controller automatically falls back to WebView navigator.vibrate!
      romAcceptsViewHaptics = false
      vi.advanceTimersByTime(50)
      controller.perform("confirm")
      await vi.runAllTimersAsync()
      expect(nativeCalls).toEqual(["segmentTick", "tap", "confirm"])
      expect(webVibrates).toEqual([[10, 26, 16]])

      // 4. In "chrome" mode, shell haptics fire while inner-page tap delegation stays silent
      mode = "chrome"
      vi.advanceTimersByTime(50)
      controller.performInnerTap()
      controller.perform("tap")
      await vi.runAllTimersAsync()
      expect(nativeCalls).toEqual(["segmentTick", "tap", "confirm", "tap"])

      // 5. In "off" mode or when host haptics is disabled, both native and web fallback stay silent
      mode = "off"
      controller.perform("tap")
      mode = "all"
      controller.setHostEnabled(false)
      controller.perform("tap")
      await vi.runAllTimersAsync()
      expect(nativeCalls).toHaveLength(4)
      expect(webVibrates).toEqual([[10, 26, 16], 10])
    } finally {
      controller.dispose()
      vi.useRealTimers()
      Object.defineProperty(globalThis, "navigator", {
        configurable: true,
        value: originalNavigator,
      })
    }
  })

  it.each(INK_EDITIONS)(
    "keeps every pop ink and timetable sticker in $id at or above 4.5:1 contrast",
    ({ colors, stickers }) => {
      const ratio = (bg: string, fg: string) => {
        const [dark, light] = [bg, fg]
          .map((hex) => {
            const [r, g, b] = [1, 3, 5].map((i) => {
              const srgb = Number.parseInt(hex.slice(i, i + 2), 16) / 255
              return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4
            }) as [number, number, number]
            return 0.2126 * r + 0.7152 * g + 0.0722 * b
          })
          .sort((a, b) => a - b) as [number, number]
        return (light + 0.05) / (dark + 0.05)
      }

      for (const stop of [...colors, ...stickers]) {
        expect(ratio(stop.bg, stop.fg)).toBeGreaterThanOrEqual(4.5)
      }
    }
  )

  it("finds the next class on the school date, excluding exams and ongoing classes", () => {
    const first: ScheduleEntry = {
      id: "first", title: "First", sourceId: "timetable", sourcePluginId: "orahako.schedule",
      category: "course", date: "2026-12-04", weekDay: 5, sections: { startSection: 1, endSection: 2 },
      time: { startMinute: 480, endMinute: 580 },
    }
    const later: ScheduleEntry = {
      ...first, id: "later", sections: { startSection: 5, endSection: 6 },
      time: { startMinute: 840, endMinute: 940 },
    }
    const snapshot: ScheduleEffectiveSnapshot = {
      allEntries: [later, { ...first, id: "exam", category: "exam", time: { startMinute: 60, endMinute: 120 } },
        { ...first, id: "tomorrow", date: "2026-12-05" }, first],
      entries: [], sources: [], calendar: { currentWeek: 8, timeZone: "Asia/Shanghai", periods: [] },
    }
    expect(resolveNextCourse(snapshot, new Date("2026-12-03T19:00:00Z"))?.id).toBe("first")
    expect(resolveNextCourse(snapshot, new Date("2026-12-04T00:00:00Z"))?.id).toBe("later")
    expect(resolveNextCourse(snapshot, new Date("2026-12-04T06:00:00Z"))).toBeUndefined()
  })

  it("only considers undated recurring courses active this academic week", () => {
    const recurring: ScheduleEntry = {
      id: "recurring",
      title: "Recurring",
      sourceId: "timetable",
      sourcePluginId: "orahako.schedule",
      category: "course",
      weekDay: 5,
      weekList: [8],
      sections: { startSection: 1, endSection: 2 },
      time: { startMinute: 480, endMinute: 580 },
    }
    const snapshot: ScheduleEffectiveSnapshot = {
      allEntries: [recurring], entries: [], sources: [],
      calendar: { currentWeek: 8, timeZone: "Asia/Shanghai", periods: [] },
    }
    expect(resolveNextCourse(snapshot, new Date("2026-12-03T23:00:00Z"))?.id).toBe("recurring")
    expect(resolveNextCourse(snapshot, new Date("2026-12-04T23:00:00Z"))).toBeUndefined()
    expect(resolveNextCourse({ ...snapshot, calendar: { currentWeek: 9, timeZone: "Asia/Shanghai", periods: [] } }, new Date("2026-12-10T23:00:00Z"))).toBeUndefined()
  })

  it("embeds @font-face declarations and scopes high-contrast screen-print CSS to data-orahako-shell", () => {
    const css = buildNeobrutalistShellCss({
      archivoUrl: "blob:archivo.woff2",
      condensedUrl: "blob:condensed.ttf",
    })

    expect(css).toContain('font-family: "NeoBrutal Archivo";')
    expect(css).toContain('url("blob:archivo.woff2")')
    expect(css).toContain('font-family: "NeoBrutal Condensed";')
    expect(css).toContain('url("blob:condensed.ttf")')
    expect(css).toContain('html[data-orahako-shell="neobrutalism"]')
    expect(css).toContain(".nb-dock-key[aria-current=\"page\"]")
    expect(css).toContain("[data-overview-course-progress]")
    expect(css).toContain("[data-gpa-summary]")
  })
})
