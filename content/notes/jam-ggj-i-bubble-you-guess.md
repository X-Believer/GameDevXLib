---
title: "《I Bubble You Guess》只给一串圆球，怎么让朋友猜出一只鹿？"
subtitle: "从香港站的 3D 你画我猜读到 Unity 放置代码，看看每一个新泡泡怎样成为下一笔的落点。"
kind: "Jam 作品分析"
group: "Global Game Jam · 香港站"
year: "2025"
categories: ["jams","design"]
sourceAuthors: ["Jiaqi","I Bubble You Guess 团队"]
keywords: "你画我猜 空间认知 建造 射线 Unity 玩家表达 香港"
status: "作者源码与站点奖项对读"
sources: [{"label":"作者操作说明","url":"https://captainceleste.itch.io/i-bubble-you-guess"},{"label":"香港理工大学奖单","url":"https://www.polyu.edu.hk/comp/news-and-events/news/2025/0219_global-game-jam-2025/?sc_lang=en"},{"label":"作者源码 · BubbleSpawnPC.cs","url":"https://github.com/jiaqi404/I_Bubble_You_Guess/blob/6b8ba8472b6fc4b8664c168bb14668a11fdb3f3a/Assets/Scripts/Bubble/BubbleSpawnPC.cs"}]
---

想象一个假想回合：抽到的题目是“鹿”。在只有球体作为基本单元的立体画布上，作画者先摆出两颗大球分别交代头部与躯干，再顺着头顶向外分叉排出一串小球充当鹿角。旁观的猜题者刚从正面看过去时，很可能先往长耳朵动物的方向猜，直到把视角转到侧面看清枝杈结构，才反应过来这是鹿。这处小转折正是《I Bubble You Guess》对传统“你画我猜”的核心改动——线索不再是扁平的线条，而是带有体积与前后遮挡关系的三维形体，轮廓会随着观察角度实时变化。

<span id="球形既是画笔也是限制" aria-hidden="true"></span>

## 球形既是表现工具，也是造型边界

作者在这套极简规则里给了玩家清晰的操作闭环：用鼠标点击放置泡泡，滚动滚轮调整球体尺寸，按右键在搭建与删除状态之间切换，同时允许自由移动相机观察空间关系。在只有单一几何原语的约束下，玩家必须靠球体大小对比和空间堆叠来传递特征。根据香港理工大学公布的 2025 年香港站获奖名单，该作品拿下了 Most Unique Concept 奖项；作者页面则补充记录了这一奖项由 Kowloon & Kepler 颁发。[作者操作说明](https://captainceleste.itch.io/i-bubble-you-guess) · [主办学校记录](https://www.polyu.edu.hk/comp/news-and-events/news/2025/0219_global-game-jam-2025/?sc_lang=en)

<span id="让刚刚画完的一笔承受下一笔" aria-hidden="true"></span>

## 让刚落下的那一笔成为下一笔的支点

要让鹿角真正从“头顶”长出来，而不是每颗球都只能孤零零地贴在地面上，关键落在附着逻辑上。公开的 Unity 脚本会在每次更新时从相机向鼠标指针位置发射射线，专门检测带有 `CanBuildOnThis` 标记的物体表面。一旦命中目标，预览泡泡就会停靠在碰撞点，并随表面法线同步调整朝向。玩家确认放置后，程序会复制这个预览对象，同时为新生成的泡泡挂上相同的 `CanBuildOnThis` 标记，使它立刻变成后续笔画的合法附着面。

在尺寸控制上，鼠标滚轮调节的是带有上下限限制的球体直径，而上一次确认留下的尺寸也能直接作为下一颗球的初始大小，方便玩家连续拼接同规格的枝节。当右键切入删除模式时，脚本并不会直接抹掉对象，而是先通过更换材质高亮标出当前选中的候选球体，等玩家再次确认后才执行缩小并移除。在球体前后重叠的立体结构里，单条鼠标射线往往会穿过不止一颗泡泡，这种提前标示候选目标的做法能减少误删，也让局部修正自然融入作画节奏。[指定提交的放置脚本](https://github.com/jiaqi404/I_Bubble_You_Guess/blob/6b8ba8472b6fc4b8664c168bb14668a11fdb3f3a/Assets/Scripts/Bubble/BubbleSpawnPC.cs) · [删除分支](https://github.com/jiaqi404/I_Bubble_You_Guess/blob/6b8ba8472b6fc4b8664c168bb14668a11fdb3f3a/Assets/Scripts/Bubble/BubbleSpawnPC.cs)

<span id="换个角度还能读出什么" aria-hidden="true"></span>

## 换一个机位，轮廓还能成立吗？

围绕这套三维猜词机制，可以设计一个用来观察视角依赖的小练习：先让作画者全程锁定正面视角完成指定物件，再安排两名猜题者分别站在正面和侧面描述各自看到的关键特征。记录下双方描述第一次出现分歧的部位，随后只允许作画者额外补上三颗球来修正。通过这样的对比，能够更直观地看出哪些局部体块真正支撑起跨视角的辨识度，也能暴露“从作画者自己的机位看明明很像”的盲区。本文内容基于作者公开的操作说明、脚本源码与获奖名单整理分析，并未实际运行该游戏版本，也未对其在线联机功能做过实测。
