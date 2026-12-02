# hss-orahako-plugins

`heshuoshuo0512` 维护的酸橙盒（[Orahako](https://github.com/Youwenqwq/orahako)）社区插件仓库，遵循 **Orahako Plugin API v1** 公开契约。

## 插件列表

| 插件 ID | 目录 | 类型 | 说明 |
| --- | --- | --- | --- |
| `community.theme.arknights` | [`plugins/theme-neobrutalism`](plugins/theme-neobrutalism) | `theme` | **新粗野主义**：黑白重墨 × 街头海报黄（`#FFDE00`），零圆角、粗黑描边、硬偏移阴影与全局逐页高对比适配（原官方仓主题迁移升级，保留插件 ID 与平滑升级路径）。 |

## 开发与校验

```bash
pnpm install
pnpm run typecheck
pnpm test
pnpm build
```

打包产物输出至 `artifacts/<plugin-id>-<version>.zip`（已加入 `.gitignore`，不提交二进制产物）。

## 发布与收录流程

1. 递增对应插件 `manifest.json` 与 `index.ts` 中的 `version`，确保 `pnpm run typecheck && pnpm test && pnpm build` 全部通过。
2. 推送版本标签 `<plugin-id>@<version>`（例如 `community.theme.arknights@1.1.0`）。
3. 在 [`Youwenqwq/orahako-plugin-registry`](https://github.com/Youwenqwq/orahako-plugin-registry) 通过 `pnpm run ingest:source --repository heshuoshuo0512/hss-orahako-plugins --ref <tag-or-sha> --source-path plugins/theme-neobrutalism` 生成元数据 PR，由 CI 从源码可重现构建校验后发布。
