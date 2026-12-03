---
title: "相邻关键帧方向几乎没变，骨骼为什么可能绕一大圈？"
subtitle: "沿 Piccolo 动画采样里的最短路径选项，区分旋转等价、四元数符号和插值速度。"
kind: "课程对读"
group: "GAMES104 · Piccolo 学习仓库"
categories: ["courses","engine","source"]
sourceAuthors: ["GAMES104 课程组","BoomingTech"]
keywords: "GAMES104 Piccolo 骨骼动画 四元数 NLERP 关键帧 最短路径 SLERP"
status: "公开讲义选页与源码对读"
related: []
sources: [{"label":"GAMES104 第 8 讲 · PDF 第 77–84 页","url":"https://slides.games-cn.org/course/GAMES104_Lecture08.pdf#page=77"},{"label":"学习仓库 · 关键帧与旋转采样","url":"https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/animation/skeleton.cpp#L50-L96"},{"label":"学习仓库 · 最短路径判定与归一化","url":"https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/core/math/quaternion.cpp#L391-L405"},{"label":"正式课程目录与录像入口","url":"https://games-cn.org/games104-slides/"}]
---

关节动作看起来跳过了整整一圈，检查前后两帧却发现它们的朝向极为接近。问题可能在“两帧之间走哪条路”。单位四元数 q 和 −q 表示同一旋转，直接对四个分量做平均却会把它们视作两个相距很远的点。

## 在平均之前先统一方向

用一个极端例子看得最清楚：下一帧的记录恰好等于 −q，若在 t=0.5 直接平均，得到零向量，无法把它归一化成有效旋转。Piccolo 的 nLerp 先算点积；开启最短路径且点积为负时，先对目标四元数反号，然后做线性插值和归一化。骨骼动画采样处传入的最短路径参数为真。第 8 讲将这种修正和 NLERP 的速度特性分别讨论。[GAMES104 第 8 讲 · PDF 第 77–84 页](https://slides.games-cn.org/course/GAMES104_Lecture08.pdf#page=77) · [学习仓库 · 关键帧与旋转采样](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/animation/skeleton.cpp#L50-L96) · [学习仓库 · 最短路径判定与归一化](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/core/math/quaternion.cpp#L391-L405)

## “走短路”和“走得匀”该怎么测？

先用 q 与 −q 作为两端，任取几个 t，检查朝向保持一致。第二组换成两个角度间隔较大的旋转，把 t 等分为四段，观察每一小段实际旋转了多少度。NLERP 的线性步骤发生在四元数分量上，归一化后角速度通常不恒定；最短路径使选择合理，却不保证等时间隔具有等角位移。

若动作在关键帧边界突然翻转，优先检查符号处理；若轨迹方向正确、只是速度曲线和动画师预期不同，再比较 SLERP 或调整关键帧节奏。把两类现象分开记录，能避免为一个纯符号问题更换整套动画系统。
