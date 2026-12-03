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

刚给角色绑定好骨架，播放第一帧时整只手却突然平移了一次。可以把复杂角色暂时缩成一个关节、一个权重为 1 的顶点，先做一个很便宜的验收：处于绑定姿势时，顶点应该仍在原来的模型空间位置。

## 为什么先要走一趟逆变换？

假设绑定时关节在模型 X=5，顶点在 X=7。顶点相对于关节的位置是 2。当前姿势里关节移动到 X=8，顶点在模型中应该来到 X=10。逆绑定把 7 映回关节空间的 2，当前关节的模型变换再把 2 映到 10。若直接把当前关节变换作用于原来的 7，就把绑定时已经包含的位置再次当成了偏移。第 8 讲第 71 页的公式明确画出了这两个空间转换。[GAMES104 第 8 讲 · PDF 第 69–73 页](https://slides.games-cn.org/course/GAMES104_Lecture08.pdf#page=69)

## 在引擎结果里核对乘法顺序

Piccolo 取得骨骼的派生位置、方向和缩放，构造当前模型空间变换，再与骨骼保存的逆 T 姿势矩阵相乘，将结果写入对应关节的动画输出。对于本站的一维例子，绑定时当前变换与绑定变换相同，乘积应为单位变换。这个性质不依赖你替它起什么矩阵变量名，适合作为最先做的测试。[学习仓库 · 组成蒙皮矩阵](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/animation/skeleton.cpp#L121-L153)

接下来再用一个旋转的关节和偏离中心的顶点测试。纯平移的两个矩阵会交换顺序，错误顺序在简单例子里可能蒙混过关；加入旋转后，顶点应围着关节旋转。如果位置正确而多个权重关节混合后变形异常，再去检查权重与调色板索引。
