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

export const INK_EDITIONS: readonly InkPaletteEdition[] = [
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

export const inkStore = defineStore({
  init: (): InkEdition => "poster-yellow",
  persist: { key: "edition", mode: "local", version: 1 },
  actions: {
    selectEdition(ctx, edition: InkEdition) {
      ctx.set(edition)
    },
  },
})
