---
title: "父物体移动三次，挂在它身上的标记要重算几次？"
subtitle: "让一次可观察的世界位置读取，决定懒更新是否真的节约了计算。"
kind: "章节研读"
group: "Game Programming Patterns · 原作者公开书稿"
categories: ["books","engine","source"]
sourceAuthors: ["Robert Nystrom"]
keywords: "脏标志 场景树 延迟更新 变换 缓存失效"
status: "公开书稿选节与实例推演"
sources: [{"label":"原作者书稿 · Deferred recalculation；cache invalidation","url":"https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/dirty-flag.markdown#L141-L190"}]
---

## 更新多、读取少，才出现合并的机会

章节用局部与世界变换解释脏标志。局部数据一改，之前算出的世界数据就可能过期；如果没有人来读取，重算可以延后。一项变化发生时要使依赖它的结果失效，否则读者将根本不知道自己拿到的是旧值。[书稿对应小节](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/dirty-flag.markdown#L141-L190)

## 用一维挂件检验延迟更新

给路标的局部横坐标设为 4，父物体先后移动到 12、15、20。它对应的世界位置依次是 16、19、24。如果三次移动后只有一个读取者，最终只计算 24 就够了。若摄像机在每次移动后都要读取路标位置，就必须分别返回三个值，此时标记并不能省掉三次必要计算。这个算例比较的是相同的读取语义，不把丢失中间结果算成加速。

## 最容易漏掉的是另一条写入路径

假设脚本移动、编辑器拖拽和网络校正都能改父物体。只在脚本接口标脏，手动拖拽时结果可能一直不对，下一次脚本移动后又“自己修好”。因此回归测试可以依次从三条真实入口写入，再读世界位置。只有每种写入都经过失效处理，缓存命中率才是一个值得讨论的优化指标。
