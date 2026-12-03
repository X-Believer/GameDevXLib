---
title: "角色转身时，为什么只改手腕的局部坐标仍会带动手指？"
subtitle: "沿 Piccolo 的骨骼节点更新，算清父节点的旋转、缩放和平移怎样传到子节点。"
kind: "课程对读"
group: "GAMES104 · Piccolo 学习仓库"
categories: ["courses","engine","source"]
sourceAuthors: ["GAMES104 课程组","BoomingTech"]
keywords: "GAMES104 Piccolo 骨骼动画 父子变换 局部空间 模型空间 节点"
status: "公开讲义选页与源码对读"
related: []
sources: [{"label":"GAMES104 第 8 讲 · PDF 第 60–68 页","url":"https://slides.games-cn.org/course/GAMES104_Lecture08.pdf#page=60"},{"label":"学习仓库 · 节点继承父级变换","url":"https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/animation/node.cpp#L35-L63"},{"label":"学习仓库 · 建立骨骼父子关系","url":"https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/animation/skeleton.cpp#L26-L36"},{"label":"正式课程目录与录像入口","url":"https://games-cn.org/games104-slides/"}]
---

在动画工具中，手指相对于手腕的位置保持不变，但角色转身后指尖在模型里的坐标已经改变。先说清楚我们读的是相对于父关节的位置，还是沿整条骨架合成后的位置，这个“矛盾”就消失了。

## 用一个二维骨架算给自己看

忽略缩放，让父关节位于模型坐标 (3, 0)，子关节在父空间偏移 (1, 0)。初始子关节在 (4, 0)；现在父关节原地绕垂直轴正转 90 度，偏移变为 (0, 1)，子关节来到 (3, 1)。子关节的局部偏移始终是同一份数据。第 8 讲先定义局部关节姿势，再沿父级关系建立模型空间姿势。[GAMES104 第 8 讲 · PDF 第 60–68 页](https://slides.games-cn.org/course/GAMES104_Lecture08.pdf#page=60)

## 在 Piccolo 里找哪一项先发生？

骨架建立时按索引为节点找到父骨骼。节点更新派生位置时，用父级缩放处理局部偏移，再施加父级方向，最后加上父级派生位置。没有父节点时走根节点路径。若手指随角色平移正确、随旋转却像是绕世界原点画圈，可同时记录父位置、父方向和子局部偏移，检查平移究竟加在旋转前还是后。[学习仓库 · 节点继承父级变换](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/animation/node.cpp#L35-L63) · [学习仓库 · 建立骨骼父子关系](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/animation/skeleton.cpp#L26-L36)

建议先让父节点只平移，再只旋转，最后加入非均匀缩放。每次只改一种输入，分别用坐标轴和关节连线验证，往往比直接观察带蒙皮的手掌更容易发现坐标系写反的位置。
