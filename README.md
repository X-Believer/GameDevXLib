# GameDevXLib

Shuyang Xing 的 Unreal Engine 与游戏设计档案馆。通过三维档案终端探索资料，通过静态文章直达代码、案例及一手来源。

[在线档案馆](https://x-believer.github.io/GameDevXLib/) · [检索资料](https://x-believer.github.io/GameDevXLib/library/) · [版本节点](docs/milestones.md) · [内容标准](docs/editorial.md) · [来源与署名](NOTICES.md)

## 本地开发

使用 Node.js 22 与 npm，在仓库根目录执行：

```sh
npm ci
npm run build
npm run preview
```

打开终端显示的本机地址，加上 `/GameDevXLib/`。构建同时生成文章和中文 Pagefind 索引。首页、资料库和文章共享同一个项目路径。

## 维护方式

每篇资料放在 `content/notes/<slug>.md`。沿用稳定 slug，更新来源和阅读状态。代码与内容分开提交，经构建与主要交互检查后合并到 main；里程碑用带注释标签记录，可通过标签对照或恢复。
