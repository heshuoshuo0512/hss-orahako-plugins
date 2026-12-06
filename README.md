# hss-orahako-plugins

`heshuoshuo0512` 维护的酸橙盒（[Orahako](https://github.com/Youwenqwq/orahako)）社区插件仓库，遵循 **Orahako Plugin API v1** 公开契约，通过 [`orahako-community/plugin-registry`](https://github.com/orahako-community/plugin-registry) 声明式源码构建流水线分发。

## 插件列表

| 插件 ID | 目录 | 类型 | 说明 |
| --- | --- | --- | --- |
| `community.theme.arknights` | [`plugins/theme-arknights`](plugins/theme-arknights) | `theme` | **明日方舟 × 新粗野主义**：罗德岛终端视觉体系，石墨画布、2px 墨边、零圆角、硬偏移阴影、工程网格与青色信号。 |
| `hss.shell.neobrutalism` | [`plugins/shell-neobrutalism`](plugins/shell-neobrutalism) | `shell` | **新粗野主义界面**：可自由编排的多色高饱和独立壳层。支持三套空间排布骨架（海报底键·左栏 / 画报顶栏·全宽 / 悬浮街机·右栏）、四套粗野流派风格（硬核直角 / 街头拼贴 / 波普圆角 / 紧凑档案）与四套多色撞色印版独立组合保存。 |

## 开发与校验

需要 Node.js 24+ 与 pnpm 12：

```bash
pnpm install
pnpm run typecheck
pnpm test
pnpm build
```

打包产物输出至 `artifacts/<plugin-id>-<version>.zip`（已加入 `.gitignore`，不提交二进制产物）。
