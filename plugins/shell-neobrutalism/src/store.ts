import { defineStore } from "@orahako/sdk"

export const INK_EDITIONS = [
  { id: "poster-yellow", labelKey: "shell.editionYellow", ink: "#ffde00", onInk: "#0a0a0a" },
  { id: "swiss-vermilion", labelKey: "shell.editionVermilion", ink: "#ff3b20", onInk: "#100603" },
  { id: "klein-cobalt", labelKey: "shell.editionCobalt", ink: "#0047ff", onInk: "#ffffff" },
  { id: "raw-newsprint", labelKey: "shell.editionMono", ink: "#0a0a0a", onInk: "#ffffff" },
] as const

export type InkEdition = (typeof INK_EDITIONS)[number]["id"]

export const inkStore = defineStore({
  init: (): InkEdition => "poster-yellow",
  persist: { key: "edition", mode: "local", version: 1 },
  actions: {
    selectEdition(ctx, edition: InkEdition) {
      ctx.set(edition)
    },
  },
})
