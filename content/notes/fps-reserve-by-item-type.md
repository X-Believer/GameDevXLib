---
title: "捡到另一种装备的补给，为什么眼前的数字不应该增加？"
subtitle: "用按类型维护的资源账本与当前 HUD 快照，解释补给、切换和填装如何保持一致。"
kind: "课程对读"
group: "FPSMultiplayer · 资源与界面"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "ReserveAmmoMap GameplayTag 资源账本 HUD 通知 多人游戏 数量守恒"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"储备按类型更新并决定是否刷新","url":"https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L161-L183"},{"label":"一次填装如何转移数值","url":"https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L142-L154"},{"label":"切换时读取相应类型的库存","url":"https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L444-L459"},{"label":"Stephen Ulibarri · 课程公开目录","url":"https://www.udemy.com/course/ue5-first-person-shooter/"}]
---

玩家当前拿着 A，拾取了只能给 B 使用的资源。界面还显示 A 的数量，玩家容易以为拾取失败。实现时，先把“玩家拥有哪些储备”和“HUD 当前正在显示哪一项”分开，才有清楚的反馈依据。

把 A 想成手里的步枪，B 想成背包里的手枪。拾到一盒手枪备弹时，手枪的库存理应增加，但 HUD 仍然显示当前步枪的备弹。如果刚才捡到的手枪弹已经记进表，切到手枪后才会在那一栏看见增加。测试时同时记录拾取物的类型标签、表内对应库存和 HUD 的读数，也要把枪内弹匣单独记下。这样能分清是资源进错类型、换枪没刷新，还是读者把弹匣和备弹当成了同一个数字。

## 一张表和两个读数

在具有权威的对象上，新增资源按装备类型的 Gameplay Tag 写进表，首次出现的类型从零开始。只有准确匹配当前类型时，才同步当前储备快照并广播对应界面变化。换到 B 时，服务端从表里取 B 的库存。这里使用 FindChecked，依赖新装备对应的表项事先存在；新增装备类型时要把这份前提纳入配置检查。[储备按类型更新并决定是否刷新](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L161-L183) [切换时读取相应类型的库存](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L444-L459)

填装通知到达时，权威端计算剩余容量和当前储备，两者中较小的数量从储备转入已装载量，再将两个结果发给客户端。假设容量 12，当前有 8，储备为 2，转移后应为 10 和 0；同一类型的总量仍是 10。加到其他类型的数值不应参与这个运算。[一次填装如何转移数值](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L142-L154)

## 给一次拾取写两行预期

先记录 A、B 各自库存，以及 A 的当前显示值。拾取 B 资源后，预期只有 B 的账本增加；切换到 B 后，当前快照与 B 账本吻合。若希望玩家在拾取时马上获得确认，可以额外展示“取得 B 的补给”，同时让当前计数继续描述手里的 A。

## 对读位置

课程字幕定位到第 07 章第 003 节 08:23 的可转移数量、第 005 节 04:52 的储备项初始化，并对照第 06 章第 008 节 08:40 的装备切换。源码链接固定在 Shuyang Xing 的个人学习提交 eb646e5。
