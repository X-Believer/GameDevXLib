---
title: "场景里有一百棵相同的树，为什么仍会有多个 draw call？"
subtitle: "顺着材质、网格和实例批次三层结构，找出资源复用究竟减少了哪一部分工作。"
kind: "课程对读"
group: "GAMES104 · Piccolo 学习仓库"
categories: ["courses","engine","source"]
sourceAuthors: ["GAMES104 课程组","BoomingTech"]
keywords: "GAMES104 Piccolo 实例化 批处理 材质 draw call 资源复用 GPU"
status: "公开讲义选页与源码对读"
related: []
sources: [{"label":"GAMES104 第 4 讲 · PDF 第 39–43 页","url":"https://slides.games-cn.org/course/GAMES104_Lecture04.pdf#page=39"},{"label":"学习仓库 · 按材质与网格分桶","url":"https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/render/passes/main_camera_pass.cpp#L2112-L2129"},{"label":"学习仓库 · 分批写入实例数据","url":"https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/render/passes/main_camera_pass.cpp#L2201-L2248"},{"label":"学习仓库 · 发出实例绘制","url":"https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/render/passes/main_camera_pass.cpp#L2318-L2325"},{"label":"正式课程目录与录像入口","url":"https://games-cn.org/games104-slides/"}]
---

复制一棵树一百次，磁盘上可能始终只有一份网格，渲染提交数量却未必是 1。第 4 讲先引入多个对象共享资源，再把相同材质与子网格排成批次。这两步优化的是不同成本。[GAMES104 第 4 讲 · PDF 第 39–43 页](https://slides.games-cn.org/course/GAMES104_Lecture04.pdf#page=39)

## 先问能否放进同一组

在 Piccolo 的这条 G-buffer 路径里，可见网格节点首先按材质归组，组内再按网格归组。实例之间可以有不同的模型矩阵；需要蒙皮的实例还会携带各自的关节信息。两棵树长得很像，若实际指向不同材质资源，就不在同一组。共享网格仍有价值，但不自动消除材质切换。[学习仓库 · 按材质与网格分桶](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/render/passes/main_camera_pass.cpp#L2112-L2129)

## 同组为什么还要分次提交？

绘制阶段会按每次能够容纳的实例数拆分组，并在每一批填入对应矩阵，再传入本次实际实例数。假设教学模型的每批上限是 4，7 棵使用材质 A、3 棵使用材质 B，各自共用相同网格，在这一个 pass 中需要 2 加 1 个批次。4 是示例参数，具体上限应查看目标实现和缓冲布局。[学习仓库 · 分批写入实例数据](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/render/passes/main_camera_pass.cpp#L2201-L2248) · [学习仓库 · 发出实例绘制](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/render/passes/main_camera_pass.cpp#L2318-L2325)

做渲染抓帧时，可以先记录进入本 pass 的可见实体数，再记录唯一材质网格组合数、非空批次数和实例总数。这样既能发现不必要的材质变体，也不会把同一个物体在阴影 pass 里的另一次绘制误算成当前批次拆分。
