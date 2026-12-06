import { defineStore } from "@orahako/sdk"

export interface InkStop {
  readonly bg: string
  readonly fg: string
}

export interface InkPaletteEdition {
  readonly id: "poster-yellow" | "bauhaus-pop" | "acid-cyber" | "retro-zine"
  readonly labelKey:
    | "shell.editionPop"
    | "shell.editionBauhaus"
    | "shell.editionCyber"
    | "shell.editionRetro"
  readonly paperLight: string
  readonly paperDark: string
  readonly colors: readonly [InkStop, InkStop, InkStop, InkStop, InkStop]
  readonly stickers: readonly [
    InkStop,
    InkStop,
    InkStop,
    InkStop,
    InkStop,
    InkStop,
    InkStop,
    InkStop,
  ]
}

export const INK_EDITIONS: readonly [InkPaletteEdition, ...InkPaletteEdition[]] = [
  {
    id: "poster-yellow",
    labelKey: "shell.editionPop",
    paperLight: "#f3efe4",
    paperDark: "#0c0c0f",
    colors: [
      { bg: "#ffde00", fg: "#0a0a0a" },
      { bg: "#ff64b4", fg: "#0a0a0a" },
      { bg: "#00e0ff", fg: "#0a0a0a" },
      { bg: "#b388ff", fg: "#0a0a0a" },
      { bg: "#2ef29b", fg: "#0a0a0a" },
    ],
    stickers: [
      { bg: "#ffde00", fg: "#0a0a0a" },
      { bg: "#ff64b4", fg: "#0a0a0a" },
      { bg: "#00e0ff", fg: "#0a0a0a" },
      { bg: "#b388ff", fg: "#0a0a0a" },
      { bg: "#2ef29b", fg: "#0a0a0a" },
      { bg: "#ff8a3d", fg: "#0a0a0a" },
      { bg: "#6ea8ff", fg: "#0a0a0a" },
      { bg: "#d4ff33", fg: "#0a0a0a" },
    ],
  },
  {
    id: "bauhaus-pop",
    labelKey: "shell.editionBauhaus",
    paperLight: "#f1ece2",
    paperDark: "#0d0c0b",
    colors: [
      { bg: "#ff4726", fg: "#0a0a0a" },
      { bg: "#ffd000", fg: "#0a0a0a" },
      { bg: "#1452f0", fg: "#ffffff" },
      { bg: "#00d68f", fg: "#0a0a0a" },
      { bg: "#ff8524", fg: "#0a0a0a" },
    ],
    stickers: [
      { bg: "#ffd000", fg: "#0a0a0a" },
      { bg: "#ff4726", fg: "#0a0a0a" },
      { bg: "#1452f0", fg: "#ffffff" },
      { bg: "#00d68f", fg: "#0a0a0a" },
      { bg: "#ff8524", fg: "#0a0a0a" },
      { bg: "#38c8ff", fg: "#0a0a0a" },
      { bg: "#ff6b9d", fg: "#0a0a0a" },
      { bg: "#a682ff", fg: "#0a0a0a" },
    ],
  },
  {
    id: "acid-cyber",
    labelKey: "shell.editionCyber",
    paperLight: "#ebeef5",
    paperDark: "#090b10",
    colors: [
      { bg: "#b8ff01", fg: "#0a0a0a" },
      { bg: "#7c3aed", fg: "#ffffff" },
      { bg: "#00e5ff", fg: "#0a0a0a" },
      { bg: "#ff477e", fg: "#0a0a0a" },
      { bg: "#ffd000", fg: "#0a0a0a" },
    ],
    stickers: [
      { bg: "#b8ff01", fg: "#0a0a0a" },
      { bg: "#7c3aed", fg: "#ffffff" },
      { bg: "#00e5ff", fg: "#0a0a0a" },
      { bg: "#ff477e", fg: "#0a0a0a" },
      { bg: "#ffd000", fg: "#0a0a0a" },
      { bg: "#3df2b6", fg: "#0a0a0a" },
      { bg: "#a882ff", fg: "#0a0a0a" },
      { bg: "#ff7a33", fg: "#0a0a0a" },
    ],
  },
  {
    id: "retro-zine",
    labelKey: "shell.editionRetro",
    paperLight: "#f5eedc",
    paperDark: "#100d0b",
    colors: [
      { bg: "#ff7a00", fg: "#0a0a0a" },
      { bg: "#16d6c1", fg: "#0a0a0a" },
      { bg: "#ffd23f", fg: "#0a0a0a" },
      { bg: "#d81159", fg: "#ffffff" },
      { bg: "#4f46e5", fg: "#ffffff" },
    ],
    stickers: [
      { bg: "#ff7a00", fg: "#0a0a0a" },
      { bg: "#16d6c1", fg: "#0a0a0a" },
      { bg: "#ffd23f", fg: "#0a0a0a" },
      { bg: "#d81159", fg: "#ffffff" },
      { bg: "#4f46e5", fg: "#ffffff" },
      { bg: "#5ce080", fg: "#0a0a0a" },
      { bg: "#ff6b8b", fg: "#0a0a0a" },
      { bg: "#4dc4ff", fg: "#0a0a0a" },
    ],
  },
] as const

export type InkEdition = InkPaletteEdition["id"]

export const LAYOUT_MODES = [
  { id: "classic", code: "L1", labelKey: "shell.layoutClassic" },
  { id: "ribbon", code: "L2", labelKey: "shell.layoutRibbon" },
  { id: "deck", code: "L3", labelKey: "shell.layoutDeck" },
] as const

export type ShellLayoutMode = (typeof LAYOUT_MODES)[number]["id"]

export const VIBE_MODES = [
  { id: "raw", code: "V1", labelKey: "shell.vibeRaw" },
  { id: "zine", code: "V2", labelKey: "shell.vibeZine" },
  { id: "pop", code: "V3", labelKey: "shell.vibePop" },
  { id: "ledger", code: "V4", labelKey: "shell.vibeLedger" },
] as const

export type BrutalVibeMode = (typeof VIBE_MODES)[number]["id"]

export const HAPTIC_MODES = [
  { id: "all", code: "H1", labelKey: "shell.hapticAll" },
  { id: "chrome", code: "H2", labelKey: "shell.hapticChrome" },
  { id: "off", code: "H0", labelKey: "shell.hapticOff" },
] as const

export type BrutalHapticMode = (typeof HAPTIC_MODES)[number]["id"]

export interface ShellStyleState {
  readonly edition: InkEdition
  readonly layout: ShellLayoutMode
  readonly vibe: BrutalVibeMode
  readonly haptics: BrutalHapticMode
}

export const DEFAULT_SHELL_STYLE: ShellStyleState = {
  edition: "poster-yellow",
  layout: "classic",
  vibe: "raw",
  haptics: "all",
}

const VALID_EDITIONS = new Set<string>(INK_EDITIONS.map((item) => item.id))
const VALID_LAYOUTS = new Set<string>(LAYOUT_MODES.map((item) => item.id))
const VALID_VIBES = new Set<string>(VIBE_MODES.map((item) => item.id))
const VALID_HAPTICS = new Set<string>(HAPTIC_MODES.map((item) => item.id))

export function normalizeShellStyleState(raw: unknown): ShellStyleState {
  if (typeof raw === "string") {
    return {
      ...DEFAULT_SHELL_STYLE,
      edition: VALID_EDITIONS.has(raw) ? (raw as InkEdition) : DEFAULT_SHELL_STYLE.edition,
    }
  }
  if (typeof raw === "object" && raw !== null && !Array.isArray(raw)) {
    const rec = raw as Record<string, unknown>
    return {
      edition:
        typeof rec.edition === "string" && VALID_EDITIONS.has(rec.edition)
          ? (rec.edition as InkEdition)
          : DEFAULT_SHELL_STYLE.edition,
      layout:
        typeof rec.layout === "string" && VALID_LAYOUTS.has(rec.layout)
          ? (rec.layout as ShellLayoutMode)
          : DEFAULT_SHELL_STYLE.layout,
      vibe:
        typeof rec.vibe === "string" && VALID_VIBES.has(rec.vibe)
          ? (rec.vibe as BrutalVibeMode)
          : DEFAULT_SHELL_STYLE.vibe,
      haptics:
        typeof rec.haptics === "string" && VALID_HAPTICS.has(rec.haptics)
          ? (rec.haptics as BrutalHapticMode)
          : DEFAULT_SHELL_STYLE.haptics,
    }
  }
  return DEFAULT_SHELL_STYLE
}

export const inkStore = defineStore({
  init: (): ShellStyleState => DEFAULT_SHELL_STYLE,
  persist: {
    key: "edition",
    mode: "local",
    version: 3,
    migrate: (persisted) => normalizeShellStyleState(persisted),
  },
  actions: {
    selectEdition(ctx, edition: InkEdition) {
      if (!VALID_EDITIONS.has(edition)) return
      ctx.set((prev) => (prev.edition === edition ? prev : { ...prev, edition }))
    },
    selectLayout(ctx, layout: ShellLayoutMode) {
      if (!VALID_LAYOUTS.has(layout)) return
      ctx.set((prev) => (prev.layout === layout ? prev : { ...prev, layout }))
    },
    selectVibe(ctx, vibe: BrutalVibeMode) {
      if (!VALID_VIBES.has(vibe)) return
      ctx.set((prev) => (prev.vibe === vibe ? prev : { ...prev, vibe }))
    },
    selectHaptics(ctx, haptics: BrutalHapticMode) {
      if (!VALID_HAPTICS.has(haptics)) return
      ctx.set((prev) => (prev.haptics === haptics ? prev : { ...prev, haptics }))
    },
  },
})
