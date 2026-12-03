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

两名角色互相跟随时，A 先读到了 B 的旧位置，B 却读到了 A 的新位置。哪怕两条移动公式完全相同，更新顺序也可能改变结果。第 3 讲用两张时间线比较按对象和按组件类型推进。[GAMES104 第 3 讲 · PDF 第 21–24 页](https://slides.games-cn.org/course/GAMES104_Lecture03.pdf#page=21)

## 先还原项目实际采用的循环

Piccolo 的 Level 遍历关卡对象，每个 GObject 再遍历自身组件，满足当前运行条件才调用组件的 tick。理解一个角色时，这种结构很直观；若组件在执行过程中读取另一个对象的可变数据，就需要知道读取发生在一帧中的哪一刻。单靠类继承图看不出这个时序。[学习仓库 · 关卡更新对象与物理](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/framework/level/level.cpp#L132-L162) · [学习仓库 · 单对象更新组件](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/framework/object/object.cpp#L41-L50)

## 用两个点观察顺序差异

让 A、B 初始位置分别为 0 和 10。本次练习规定每次向对方移动当前距离的一半。在同一份旧位置上分别计算，两者都到 5。若先把 A 更新到 5，再由 B 读取新的 A，B 会停在 7.5。两个结果的差异来自采样时刻，和帧率高低无关。

如果期望双方同时决定，可以在帧初保存两者的位置，再集中提交新位置；若要求追踪者实时响应先行动者，则可写明这项顺序约束。按组件批处理可能方便并行和改善局部性，但只有明确哪些数据可同时读写，改循环才不会悄悄改玩法。
