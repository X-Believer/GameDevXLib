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

在第 N 帧将 Piccolo 中的一个可见网格向右移动时，调试窗口可能已经显示了新坐标，但屏幕上的画面却依然停在原地。由于当前版本的逻辑与渲染采用单线程顺序执行，我们可以在同一帧内分三处进行观察和记录：首先确认逻辑对象的位置确实已经更新，接着查看它是否生成了待交换的变化记录，最后追踪渲染侧是否成功拿到了对应的记录。

<span id="顺着一帧走到交接点" aria-hidden="true"></span>

## 顺着单帧时序走向数据交接点

在探讨是否需要将逻辑与渲染拆分到不同线程之前，研究生产者与消费者之间的数据约定更为关键。相关课程的第 2 讲在展示不同线程组织方式前，先画出了一帧内动画与渲染的更新流程。 [GAMES104 第 2 讲 · PDF 第 17–19 页](https://slides.games-cn.org/course/GAMES104_Lecture02.pdf#page=17)在 Piccolo 的这一版本中，主循环入口 tickOneFrame 明确采用单线程顺序执行：系统先运行逻辑更新，随后交换逻辑与渲染数据，最后才执行渲染更新。 [学习仓库 · 一帧的执行顺序](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/engine.cpp#L68-L79)这一顺序让开发者得以剥离多线程并发干扰，直接审视两端的交接机制。

<span id="为什么更新了逻辑仍可能暂时不能交换" aria-hidden="true"></span>

## 交换区的卡点与分步排查顺序

即便逻辑侧已经完成了坐标修改，数据交接也未必会立即发生。Piccolo 的交换区维护着相互独立的逻辑索引和渲染索引，在执行数据交换前，isReadyToSwap 会检查渲染端是否还有尚未处理完的对象、摄像机、粒子等可选数据；只要仍有待处理项，系统就不会进行此次交换。 [学习仓库 · 交换条件](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/render/render_swap_context.cpp#L33-L54)

基于这一机制，直接对比屏幕前后两帧的画面变化只能看到最终症状，更有针对性的排查顺序应当是：

1. 观察逻辑侧是否真正生成了变更请求；
2. 检查交换区的交接动作是否实际发生；
3. 排查渲染侧是否顺利消费并清理了这些请求。

根据上述提交设计的调试练习建议：测试时只移动单个可追踪的物体，并在运行中同步记录逻辑序号、交换区索引以及渲染消费序号。如果日志显示逻辑侧已经产生了两次更新，但渲染侧始终没有释放旧项，排查重点就应当放在渲染端的消费与清理逻辑上；反之，如果逻辑侧从未形成任何变更记录，那么问题便出在数据进入交换区之前。
