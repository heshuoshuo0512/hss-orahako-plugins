import { describe, expect, it, vi } from "vitest"
import {
  PLUGIN_API_VERSION,
  type PluginPageContribution,
  type PluginUIServiceSnapshot,
  type RouteLocation,
} from "@orahako/sdk"
import neobrutalistShellPlugin, {
  buildMobileTabs,
  buildNavGroups,
  buildNeobrutalistShellCss,
  manifest,
  NEOBRUTAL_SHELL_ID,
  NEOBRUTAL_SHELL_PLUGIN_ID,
  neobrutalShellChildren,
  resolveActivePageForLocation,
  resolveRouteCode,
} from "./index"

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
      storage: {
        local: { getItem: vi.fn(), setItem: vi.fn(), removeItem: vi.fn() },
        secure: { getItem: vi.fn(), setItem: vi.fn(), removeItem: vi.fn() },
      },
    } as unknown as ApplyContext

    await neobrutalistShellPlugin.apply(ctx, {})

    expect(declaredSlots.sort()).toEqual(Object.keys(neobrutalShellChildren).sort())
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
    expect(css).toContain("--nb-yellow: #ffde00;")
    expect(css).toContain("--nb-lime: #b8ff01;")
    expect(css).toContain("--nb-red: #ff2a00;")
    expect(css).toContain(".nb-dock-key[aria-current=\"page\"]")
    expect(css).toContain("[data-overview-course-progress]")
    expect(css).toContain("[data-gpa-summary]")
  })
})
