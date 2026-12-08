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

<span id="一张表和两个读数" aria-hidden="true"></span>
## 换枪前后盯紧哪几组数字

想象一下，玩家正端着步枪走过战场，顺手捡起一盒手枪弹，却发现准星旁边的步枪备弹数字纹丝不动。这种时候不要急着怀疑拾取没生效，先去核对手枪对应的库存，再把武器切换成手枪，看看界面上的那栏余额是不是已经补上了刚才的收获。要做一次完整的观察，建议把拾取物的类型、对应的备弹量、枪内弹匣里的子弹数，以及切换武器前后的界面读数都记下来，这样就能把“没变”和“变了”放在同一条时间线上看清楚。

<span id="给一次拾取写两行预期" aria-hidden="true"></span>
## 拾取时分账与切枪后的快照

把这种行为拆开看，核心在于把“分类记账”和“当前展示”分开。测试前可以先记下装备 A 和装备 B 各自的库存，同时留一份 A 当前显示值的记录；当玩家拾取 B 的资源时，预期只有 B 的账本增加，而眼前当前计数依然描述手里的 A。等到玩家真正切换到 B 时，当前快照才应该和 B 的账本对上。如果你希望玩家在捡到补给的那一刻就拿到即时反馈，可以考虑额外展示“取得 B 的补给”这类提示，同时让当前计数继续对应手里的 A，而不是强行把另一把枪的数字塞进眼前的计数器。

<span id="对读位置" aria-hidden="true"></span>
## 权威端记账、装填转移与对照位置

从权威端的实现逻辑来看，新进来的资源会按装备类型的 Gameplay Tag 写入对应的表，第一次出现的类型会从零起步。只有当新增资源的装备类型与当前类型精确匹配时，才会去同步当前储备快照并广播界面变化。 [储备按类型更新并决定是否刷新](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L161-L183)玩家切到 B 时，服务端从表里取出 B 的库存；这里调用的是 `FindChecked`，意味着新装备对应的表项必须提前准备好，新增装备类型时应当把这项前提放进配置检查清单里。[切换时读取相应类型的库存](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L444-L459)

等到填装通知送达，权威端会分别算一算剩余容量和当前储备，把两者里较小的那一部分从储备转进已装载量，再把这两个结果同步给客户端。以容量为 12、当前已装载 8、储备为 2 的假设情景为例，转移之后已装载量和储备应分别为 10 和 0，同一类型的总量依然是 10，而属于其他类型的数值不会参与这次计算。[一次填装如何转移数值](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Combat/CombatComponent.cpp#L142-L154)

如果想把这些逻辑与课程和代码细节对上，可以参考课程字幕的几个时间定位：第 07 章第 003 节 08:23 处涉及可转移数量，第 07 章第 005 节 04:52 处涉及储备项初始化，还可以对照第 06 章第 008 节 08:40 处的装备切换；相关源码则固定在 Shuyang Xing 的个人学习提交 eb646e5。
