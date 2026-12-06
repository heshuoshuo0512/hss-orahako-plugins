# hss-orahako-plugins

`heshuoshuo0512` 维护的酸橙盒（[Orahako](https://github.com/Youwenqwq/orahako)）社区插件仓库，遵循 **Orahako Plugin API v1** 公开契约，通过 [`orahako-community/plugin-registry`](https://github.com/orahako-community/plugin-registry) 声明式源码构建流水线分发。

## 插件列表

| 插件 ID | 目录 | 类型 | 说明 |
| --- | --- | --- | --- |
| `community.theme.arknights` | [`plugins/theme-arknights`](plugins/theme-arknights) | `theme` | **明日方舟 × 新粗野主义**：罗德岛终端视觉体系，石墨画布、2px 墨边、零圆角、硬偏移阴影、工程网格与青色信号。 |
| `hss.shell.neobrutalism` | [`plugins/shell-neobrutalism`](plugins/shell-neobrutalism) | `shell` | **新粗野主义界面**：街头海报风独立壳层（双层报刊刊头、机械按键底栏、全模块指令矩阵、内置开源字库与 8 色高饱和课表贴纸）。内置街头波普、包豪斯原色、酸橙赛博、复古丝网印四套多色撞色印版，支持移动端 `INDEX` 或桌面侧栏一键切换并与深浅模式独立保存。 |

## 开发与校验

需要 Node.js 24+ 与 pnpm 12：

```bash
pnpm install
pnpm run typecheck
pnpm test
pnpm build
```

打包产物输出至 `artifacts/<plugin-id>-<version>.zip`（已加入 `.gitignore`，不提交二进制产物）。
