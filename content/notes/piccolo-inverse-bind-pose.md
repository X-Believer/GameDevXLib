---
title: "骨架处于绑定姿势时，网格为什么应该原地不动？"
subtitle: "借一个单关节顶点理解逆绑定矩阵，再对照 Piccolo 输出给动画结果的矩阵乘法。"
kind: "课程对读"
group: "GAMES104 · Piccolo 学习仓库"
categories: ["courses","engine","source"]
sourceAuthors: ["GAMES104 课程组","BoomingTech"]
keywords: "GAMES104 Piccolo 蒙皮 逆绑定矩阵 Bind Pose 矩阵调色板 顶点"
status: "公开讲义选页与源码对读"
related: []
sources: [{"label":"GAMES104 第 8 讲 · PDF 第 69–73 页","url":"https://slides.games-cn.org/course/GAMES104_Lecture08.pdf#page=69"},{"label":"学习仓库 · 组成蒙皮矩阵","url":"https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/animation/skeleton.cpp#L121-L153"},{"label":"正式课程目录与录像入口","url":"https://games-cn.org/games104-slides/"}]
---

刚把骨架绑定到角色网格上，只要一播放第一帧动画，整只手就突然整体偏移了一段距离——这是做骨骼蒙皮时常碰到的现象。排查这类问题时，不必一开始就盯着整套复杂的角色层级，可以先将场景简化为单个关节和一个权重为 1 的顶点，做一个成本很低的基线验证：当骨架处于绑定姿势时，这个顶点应当停留在它原本的模型空间坐标上。

<span id="为什么先要走一趟逆变换" aria-hidden="true"></span>

## 为什么蒙皮前要先做一次逆变换？

假设在绑定时刻，某个关节位于模型空间的 `X=5`，受它控制的顶点位于 `X=7`，那么该顶点相对于关节的局部偏移量就是 `2`。当动画播放到当前姿势、关节移动到 `X=8` 时，顶点在模型空间中的目标位置理应来到 `X=10`。

要算出这个新位置，顶点必须经历两步坐标空间转换：逆绑定矩阵先把模型空间中的 `7` 映射回关节局部空间中的 `2`，随后关节当前的模型空间变换再把局部空间的 `2` 映射到 `10`。如果跳过逆绑定步骤，直接把关节当前的模型变换作用在原始坐标 `7` 上，就相当于把绑定姿势下原本已经包含的偏移量又叠加了一遍。第 8 讲第 71 页的公式清楚地列出了这两个空间的转换关系。[GAMES104 第 8 讲 · PDF 第 69–73 页](https://slides.games-cn.org/course/GAMES104_Lecture08.pdf#page=69)

<span id="在引擎结果里核对乘法顺序" aria-hidden="true"></span>

## 在引擎实现中核对矩阵乘法顺序

在 Piccolo 的实现路径中，引擎先获取骨骼的派生位置、朝向与缩放并构造出当前的模型空间变换矩阵，接着将其与骨骼预先保存的逆 T 姿势矩阵相乘，最后把结果写入对应关节的动画输出中。回到前面的一维算例，当骨架处于绑定姿势时，关节的当前模型变换与绑定时的模型变换完全一致，此时当前模型变换矩阵乘以该绑定矩阵的逆矩阵，得到的应当是单位矩阵。这一代数性质与代码里具体的矩阵变量命名无关，很适合作为排查蒙皮管线的第一项检查。[学习仓库 · 组成蒙皮矩阵](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/animation/skeleton.cpp#L121-L153)

完成单轴平移测试后，下一步可以引入旋转，用一个发生旋转的关节搭配偏离关节中心的顶点继续验证。纯平移变换之间满足乘法交换律，因此即便矩阵相乘的顺序写反，在仅包含平移的简单测试用例里也可能蒙混过关；一旦加入旋转，正确的顺序会让顶点围绕关节中心转动。如果单关节测试下的顶点位置表现正常，但多个关节按权重混合后模型依然变形异常，排查方向就可以转向顶点权重分配与矩阵调色板索引。
