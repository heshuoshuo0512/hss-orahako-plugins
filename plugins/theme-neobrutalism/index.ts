import { definePlugin, PLUGIN_API_VERSION, type PluginManifest } from "@orahako/sdk"
import { neobrutalismThemeCss } from "./styles"

export const manifest: PluginManifest = {
  id: "hss.theme.neobrutalism",
  name: "新粗野主义",
  version: "1.0.0",
  apiVersion: PLUGIN_API_VERSION,
  minAppVersion: "0.15.0",
  kind: "theme",
  categories: ["theme"],
  inject: ["ui"],
  providerIndependent: true,
  entry: "dist/index.js",
  description: "黑白重墨与街头海报黄的新粗野主义视觉体系：零圆角、粗黑描边、硬偏移阴影与全页面高对比排版适配。",
  author: "heshuoshuo0512",
  homepage: "https://github.com/heshuoshuo0512/hss-orahako-plugins/tree/main/plugins/theme-neobrutalism",
}

export const definition = definePlugin({
  manifest,
  inject: ["ui"] as const,
  apply(ctx) {
    ctx.ui.registerTheme({
      id: "neobrutalism",
      name: "新粗野主义",
      css: neobrutalismThemeCss,
    })
  },
})

export default definition
