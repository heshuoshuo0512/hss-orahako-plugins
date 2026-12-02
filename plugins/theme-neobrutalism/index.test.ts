import { readFileSync } from "node:fs"
import { describe, expect, it, vi } from "vitest"
import { PLUGIN_API_VERSION, type PluginThemeDefinition } from "@orahako/sdk"
import definition, { manifest } from "./index"
import { neobrutalismThemeCss } from "./styles"

type ApplyContext = Parameters<typeof definition.apply>[0]

function createContext() {
  const registered: PluginThemeDefinition[] = []
  const disposers: (() => void)[] = []

  const ctx = {
    ui: {
      registerTheme: vi.fn((theme: PluginThemeDefinition) => {
        registered.push(theme)
        const dispose = () => {
          const index = registered.indexOf(theme)
          if (index >= 0) registered.splice(index, 1)
        }
        disposers.push(dispose)
        return dispose
      }),
    },
  } as unknown as ApplyContext

  return {
    ctx,
    registered,
    dispose: () => {
      for (const dispose of disposers.splice(0).reverse()) dispose()
    },
  }
}

describe("community.theme.arknights (新粗野主义)", () => {
  it("keeps manifest.json and runtime manifest synchronized on API v1", () => {
    const diskManifest = JSON.parse(
      readFileSync(new URL("./manifest.json", import.meta.url), "utf8")
    )

    expect(diskManifest).toEqual(manifest)
    expect(manifest.id).toBe("community.theme.arknights")
    expect(manifest.name).toBe("新粗野主义")
    expect(manifest.version).toBe("1.1.0")
    expect(manifest.apiVersion).toBe(PLUGIN_API_VERSION)
    expect(manifest.kind).toBe("theme")
    expect(manifest.providerIndependent).toBe(true)
    expect(manifest.inject).toEqual(["ui"])
    expect(manifest.entry).toBe("dist/index.js")
    expect(manifest.homepage).toBe("https://github.com/heshuoshuo0512/hss-orahako-plugins")
    expect(definition.inject).toEqual(["ui"])
  })

  it("registers the theme with preserved upgrade ID and disposes cleanly", async () => {
    const { ctx, registered, dispose } = createContext()

    expect(registered).toEqual([])
    await definition.apply(ctx, {})

    expect(registered).toEqual([
      {
        id: "arknights",
        name: "新粗野主义",
        css: neobrutalismThemeCss,
      },
    ])

    dispose()
    expect(registered).toEqual([])
  })

  it("defines high-contrast black/white/yellow Neo-Brutalist tokens and per-page selectors", () => {
    // Palette & geometry contract
    expect(neobrutalismThemeCss).toContain("--brand: #ffde00;")
    expect(neobrutalismThemeCss).toContain("--brand-foreground: #0a0a0a;")
    expect(neobrutalismThemeCss).toContain("--radius: 0rem;")
    expect(neobrutalismThemeCss).toContain("border-radius: 0 !important;")

    // Global shell & primitives
    for (const selector of [
      'header[data-shell-header]',
      'nav[data-shell-bottom-nav]',
      '[data-slot="card"]',
      '[data-slot="grouped-list-icon"]',
      '[data-slot="button"]',
      '[data-slot="tabs-list"]',
      '[data-slot="switch"]',
      '[data-slot="drawer-content"]',
    ]) {
      expect(neobrutalismThemeCss).toContain(selector)
    }

    // Per-feature page adaptations
    for (const pageHook of [
      '[data-overview-root]',
      '[data-schedule-grid]',
      '[data-page="school-schedule"]',
      '[data-page="grades"]',
      '[data-gpa-summary]',
      '[data-page="exams"]',
      '[data-page="makeup-exams"]',
      '[data-page="free-rooms"]',
      '[data-labor-page]',
      '[data-evaluation-task]',
      '[data-page="me"]',
      '[data-page="settings"]',
      '[data-page="theme"]',
      '.fixed.inset-0.touch-none',
    ]) {
      expect(neobrutalismThemeCss).toContain(pageHook)
    }
  })
})
