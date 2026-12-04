---
title: "逻辑已经改了位置，渲染从哪里得到这一帧的数据？"
subtitle: "从 Piccolo 的单帧入口追到交换区，看清系统分工、数据交接和线程调度各解决什么问题。"
kind: "课程对读"
group: "GAMES104 · Piccolo 学习仓库"
categories: ["courses","engine","source"]
sourceAuthors: ["GAMES104 课程组","BoomingTech"]
keywords: "GAMES104 Piccolo 引擎架构 游戏循环 RenderSwapContext 双缓冲 Tick"
status: "公开讲义选页与源码对读"
related: []
sources: [{"label":"GAMES104 第 2 讲 · PDF 第 17–19 页","url":"https://slides.games-cn.org/course/GAMES104_Lecture02.pdf#page=17"},{"label":"学习仓库 · 一帧的执行顺序","url":"https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/engine.cpp#L68-L79"},{"label":"学习仓库 · 交换条件","url":"https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/render/render_swap_context.cpp#L33-L54"},{"label":"正式课程目录与录像入口","url":"https://games-cn.org/games104-slides/"}]
---

调试物体运动时，逻辑窗口里的坐标已经改变，画面却迟迟没有跟上。若一开始就去找渲染线程的锁，可能会错过更直接的问题：这一帧的变更有没有交给渲染系统？

本文跟踪的是 Piccolo 示例中的单线程主循环。可以选一个可见的网格，让它在第 N 帧的逻辑更新中向右移动。此时屏幕上的网格要跟上，渲染更新必须拿到描述这次变化的数据。交换区里放的是等待读取的更新记录，逻辑对象本身的位置已经有了新值。排查时在第 N 帧分别记下逻辑位置、逻辑侧的变更记录和渲染侧收到的内容。逻辑已经向右移动而渲染没收到变化时，正好可以定位到交换前后的断点。

## 顺着一帧走到交接点

第 2 讲先画出一帧动画与渲染的更新，再展示不同线程组织方式。Piccolo 的 tickOneFrame 在这一版本中先运行逻辑，随后交换逻辑与渲染数据，再执行渲染更新。入口明确采用单线程顺序执行。这让我们可以先研究生产者和消费者如何约定数据，再讨论是否需要把两者放上不同线程。[GAMES104 第 2 讲 · PDF 第 17–19 页](https://slides.games-cn.org/course/GAMES104_Lecture02.pdf#page=17) · [学习仓库 · 一帧的执行顺序](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/engine.cpp#L68-L79)

## 为什么更新了逻辑仍可能暂时不能交换？

交换区有独立的逻辑索引和渲染索引。isReadyToSwap 会检查渲染端尚未处理完的对象、摄像机、粒子等可选数据；仍有待处理项就不会进行此次交换。这给出了一个具体排查顺序：先观察逻辑侧是否生成请求，再看交换是否发生，最后查渲染侧是否消费请求。直接比较屏幕前后两帧，只能看到最终症状。[学习仓库 · 交换条件](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/render/render_swap_context.cpp#L33-L54)

建议只移动一个可追踪的物体，同时记录逻辑序号、交换区索引和消费序号。若逻辑产生了两次更新但渲染侧始终没有释放旧项，继续检查消费和清理；若逻辑侧从未形成变更，问题就在交接之前。这是根据指定提交设计的调试练习。
