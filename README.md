# hss-orahako-plugins

`heshuoshuo0512` 维护的酸橙盒（[Orahako](https://github.com/Youwenqwq/orahako)）社区插件仓库，遵循 **Orahako Plugin API v1** 公开契约，通过 [`orahako-community/plugin-registry`](https://github.com/orahako-community/plugin-registry) 声明式源码构建流水线分发。

## 插件列表

| 插件 ID | 目录 | 类型 | 说明 |
| --- | --- | --- | --- |
| `community.theme.arknights` | [`plugins/theme-arknights`](plugins/theme-arknights) | `theme` | **明日方舟 × 新粗野主义**：罗德岛终端视觉体系，石墨画布、2px 墨边、零圆角、硬偏移阴影、工程网格与青色信号。 |
| `hss.theme.neobrutalism` | [`plugins/theme-neobrutalism`](plugins/theme-neobrutalism) | `theme` | **新粗野主义**：黑白重墨 × 街头海报黄（`#FFDE00`），零圆角、粗黑描边、硬偏移阴影与全页面高对比排版适配。 |

## 开发与校验

需要 Node.js 24+ 与 pnpm 12：

```bash
pnpm install
pnpm run typecheck
pnpm test
pnpm build
```

打包产物输出至 `artifacts/<plugin-id>-<version>.zip`（已加入 `.gitignore`，不提交二进制产物）。

## 发布流程

1. 递增对应插件 `manifest.json` 与 `index.ts` 中的 `version`，确保 `pnpm run typecheck && pnpm test && pnpm build` 全部通过。
2. 校验并推送版本标签 `<plugin-id>@<version>`（单次推送不超过 3 个 tag）：

   ```bash
   pnpm run validate:tag -- hss.theme.neobrutalism@1.0.0
   git tag hss.theme.neobrutalism@1.0.0
   git push origin hss.theme.neobrutalism@1.0.0
   ```

3. 在 [`orahako-community/plugin-registry`](https://github.com/orahako-community/plugin-registry) 执行声明式源码构建收录：

   ```bash
   pnpm run ingest:source \
     --repository heshuoshuo0512/hss-orahako-plugins \
     --ref <tag-or-commit-sha> \
     --source-path plugins/<plugin-dir> \
     --changelog "..."
   ```
