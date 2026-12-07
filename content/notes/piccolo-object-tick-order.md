---
title: "先更新完一个角色，还是先更新所有角色的移动？"
subtitle: "沿 Piccolo 的 Level 与 GObject 两层循环，把依赖顺序和批量处理的取舍落到一个双角色例子里。"
kind: "课程对读"
group: "GAMES104 · Piccolo 学习仓库"
categories: ["courses","engine","source"]
sourceAuthors: ["GAMES104 课程组","BoomingTech"]
keywords: "GAMES104 Piccolo 游戏循环 组件更新 Tick 依赖顺序 对象遍历"
status: "公开讲义选页与源码对读"
related: []
sources: [{"label":"GAMES104 第 3 讲 · PDF 第 21–24 页","url":"https://slides.games-cn.org/course/GAMES104_Lecture03.pdf#page=21"},{"label":"学习仓库 · 关卡更新对象与物理","url":"https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/framework/level/level.cpp#L132-L162"},{"label":"学习仓库 · 单对象更新组件","url":"https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/framework/object/object.cpp#L41-L50"},{"label":"正式课程目录与录像入口","url":"https://games-cn.org/games104-slides/"}]
---

设想两名角色在场景中互相跟随：即便双方执行完全相同的移动公式，一旦更新顺序不同，A 先读到 B 的旧位置，B 却读到 A 的新位置，最终算出的落点就会出现偏差。第 3 讲用两张时间线对比了两种推进方式：一种是按对象逐个处理，另一种是按组件类型集中推进。[GAMES104 第 3 讲 · PDF 第 21–24 页](https://slides.games-cn.org/course/GAMES104_Lecture03.pdf#page=21)

<span id="先还原项目实际采用的循环" aria-hidden="true"></span>

## 从 Piccolo 的实际循环看读取时机

先还原项目当前采用的推进顺序：在 Piccolo 中，`Level` 会遍历关卡里的对象，随后每个 `GObject` 再遍历自身的组件，并在当前运行条件允许时调用组件的 `tick`。[学习仓库 · 关卡更新对象与物理](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/framework/level/level.cpp#L132-L162) 当你只单独观察一个角色时，这套结构非常直观；但只要某个组件在执行期间读取了另一个对象的可变数据，读取究竟发生在一帧里的哪一刻就变得至关重要，而单靠类继承图是看不出这层时序关系的。[学习仓库 · 单对象更新组件](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/framework/object/object.cpp#L41-L50)

<span id="用两个点观察顺序差异" aria-hidden="true"></span>

## 用两个移动点观察采样差异

为了更清楚地观察顺序带来的偏差，我们看一个练习情景：假设角色 A 和角色 B 的初始位置分别为 0 和 10，规定每次迭代都向对方移动当前距离的一半。

* **基于同一份旧位置计算：** 如果双方都在帧初的旧坐标上独立求值，A 和 B 最终都会移动到 5。
* **按顺序依次更新：** 如果先将 A 更新到 5，紧接着再让 B 去读取 A 的新位置，B 算出的目标位置就会停在 7.5。

这两种结果的偏差完全源于数据采样的时刻不同，与帧率高低无关。

面对这种时序差异，设计循环时需要按具体的玩法意图来约束读写方式。如果期望双方在逻辑上同时做出决策，可以在帧初先保存两者的位置快照，计算完成后再集中提交新位置；相反，如果设计上就是要求追踪者实时响应先行动的角色，那就应当把这项先后顺序约束明确写下来。至于按组件批处理的方案，它可能更便于并行计算并改善内存局部性，但在动手调整循环结构之前，必须先厘清哪些数据允许同时读写，这样才能避免在重构时悄悄改掉原有的玩法表现。
