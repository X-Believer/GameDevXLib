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

在搭建一片森林时，美术或策划往往会直接把同一棵树复制一百次，摆满山坡。此时磁盘上可能始终只有一份树干与树叶的网格资源，显存里也无需重复加载一百份几何顶点，但打开性能分析工具一看，实际提交给 GPU 的 draw call 数量却往往不是 1。这背后的原因在于，资源共享与渲染合批处理的是渲染管线里两类完全不同的成本。正如第 4 讲所梳理的逻辑，引擎先引入多个对象共享底层资源，以此降低内存占用与加载开销；随后再把具备相同材质与子网格的实例排成批次，减少 CPU 向 GPU 提交绘制命令的频率。只有前者而没有满足后者的合批条件，绘制调用依然会被拆散。 [GAMES104 第 4 讲 · PDF 第 39–43 页](https://slides.games-cn.org/course/GAMES104_Lecture04.pdf#page=39)



## 先问能否放进同一组

把目光放进 Piccolo 引擎的 G-buffer 渲染路径，就能看清这层分组规则是如何约束合批的。每一帧筛选出可见网格节点后，渲染器首先按材质归组，在同一个材质组内部再按网格归组。合批并不要求所有树完全静止或一模一样：同一组内的不同实例允许拥有各自的模型矩阵，从而分布在场景的不同位置、拥有不同的旋转和缩放；如果遇到需要骨骼动画的物体，各个实例还可以携带独立的关节信息。然而，分组的边界卡在资源引用上。哪怕两棵树在画面里长得几乎完全一样，只要它们在数据层面实际指向了不同的材质资源，就不会被放进同一个批次组。共享同一份网格依然能省下几何数据存储，却无法自动消除材质状态切换带来的拆分。 [学习仓库 · 按材质与网格分桶](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/render/passes/main_camera_pass.cpp#L2112-L2129)



## 同组为什么还要分次提交？

即便所有树都完美落进了同一个“材质加网格”的分组，最终的 draw call 数量还要受限于单次提交的容量上限。进入绘制阶段后，引擎会按照单次绘制能够容纳的最大实例数对分组进行切分，为每一批填入对应的逐实例矩阵数据，并在调用绘制接口时传入这一批的实际实例数量。为了直观理解这个过程，不妨看一个教学模型中的具体算例：假设当前每批最多容纳 4 个实例，场景中有 7 棵树使用材质 A、3 棵树使用材质 B，且这 10 棵树共用完全相同的网格。在当前这一个渲染 pass 中，材质 A 的 7 棵树会被拆成 2 个批次（满载的 4 个加上剩余的 3 个），材质 B 的 3 棵树则需要单独占用 1 个批次，最终一共产生 2 加 1 个批次。需要注意的是，这里的 4 只是方便演算的示例参数，真实引擎中的单批上限取决于目标渲染后端的具体实现以及常量或结构化缓冲区的内存布局。 [学习仓库 · 分批写入实例数据](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/render/passes/main_camera_pass.cpp#L2201-L2248) · [学习仓库 · 发出实例绘制](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/render/passes/main_camera_pass.cpp#L2318-L2325)

当我们在实际项目中遇到批次比预期多、准备打开抓帧工具排查原因时，按顺序统计几个核心指标能大幅减少误判。建议先记录进入当前 pass 的可见实体总数，接着统计唯一的“材质与网格组合”数量，最后核对实际发出的非空批次数以及绘制的实例总数。通过对比可见实体数与唯一组合数，开发者能迅速揪出那些肉眼难辨、却在底层悄悄分裂批次的冗余材质变体；而把统计范围严格锁定在单个 pass 内部，则能避免把同一棵树在阴影 pass 等其他阶段产生的额外绘制调用，误算成当前几何 pass 的批次拆分。
