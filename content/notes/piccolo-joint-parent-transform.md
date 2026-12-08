---
title: "角色转身时，为什么不改手指局部坐标仍会带动指尖移动？"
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

在动画工具中排查骨骼变换时，常会遇到一个看似矛盾的现象：手指相对于手腕的局部位置没有改动，但角色整体转身或手腕发生旋转后，指尖在模型里的坐标却发生了改变。只要先理清我们读取的究竟是相对于父关节的局部数据，还是沿整条骨架层级合成后的位置，这个表面上的矛盾就会迎刃而解。

<span id="用一个二维骨架算给自己看" aria-hidden="true"></span>

## 用二维算例拆解局部偏移与模型空间坐标

为了看清骨骼层级的传递机制，可以构建一个忽略缩放的二维骨架算例。假设父关节位于模型空间坐标 (3, 0)，子关节在父空间中的局部偏移固定为 (1, 0)，此时子关节在模型空间中的初始位置为 (4, 0)。接着保持父关节的位置 (3, 0) 不变，仅让其原地绕垂直轴正转 90 度。旋转后，子关节在父空间里的局部偏移数值仍保留为同一份 (1, 0) 数据，但经过父关节的旋转变换后，这段偏移在模型空间中的分量变为 (0, 1)，从而使子关节的模型空间位置移动到了 (3, 1)。这与第 8 讲中的核心流程一致：系统先定义局部关节姿势，再沿着父级关系逐层建立模型空间姿势，而这里的模型空间坐标还需与后续的场景世界空间加以区分。[GAMES104 第 8 讲 · PDF 第 60–68 页](https://slides.games-cn.org/course/GAMES104_Lecture08.pdf#page=60)

<span id="在-piccolo-里找哪一项先发生" aria-hidden="true"></span>

## 顺着 Piccolo 的计算顺序排查空间转换错误

在实际引擎代码中，这种层级合成有着严格的计算顺序。参考 Piccolo 的实现逻辑，骨架建立时会按索引为各个节点找到对应的父骨骼；当节点更新派生位置时，如果存在父节点，系统会先用父级缩放处理自身的局部偏移，再施加父级方向，最后才加上父级的派生位置，若没有父节点则走根节点路径。如果在开发中遇到手指随角色平移表现正常、但随旋转却像是绕着世界原点画圈的异常，可以同时记录父位置、父方向和子局部偏移，重点检查代码中是否将平移加在了旋转之前。[学习仓库 · 节点继承父级变换](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/animation/node.cpp#L35-L63) · [学习仓库 · 建立骨骼父子关系](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/animation/skeleton.cpp#L26-L36)

面对这类变换异常，排查时建议先让父节点只做平移，再测试只做旋转，最后才加入非均匀缩放。每次只改动一种输入变量，并分别借助坐标轴与关节连线来验证结果，这种分步隔离的方式往往比直接观察带蒙皮的手掌模型更容易发现坐标系写反的位置。
