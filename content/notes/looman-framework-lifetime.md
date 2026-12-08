---
sourceAuthors: ["Tom Looman", "Dan Kestranek"]
title: "重生以后，谁还记得这名玩家？"
subtitle: "对读 Tom Looman 的 Gameplay Framework 教程与 GASDocumentation 的三处初始化代码。"
kind: "教程精读"
group: "Tom Looman"
categories: ["engine","authors","source"]
keywords: "PlayerState Pawn PlayerController GameMode GameState 重生 OwnerActor AvatarActor"
status: "全文与源码对照"
related: ["gas-4","gas-7","tom-looman"]
sources: [{"label":"Tom Looman · Unreal Gameplay Framework Guide for C++","url":"https://tomlooman.com/unreal-engine-gameplay-framework/"},{"label":"AGDPlayerState 构造","url":"https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L15"},{"label":"AGDHeroCharacter 初始化","url":"https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L88"},{"label":"小兵初始化","url":"https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Minions/GDMinionCharacter.cpp#L53"}]
---

一场对战里，玩家按下开火键打完这一轮，随后角色阵亡。在等待重生的间隙，玩家切换视角旁观战局，接着控制一具全新的角色重返战场。此时上一具 Pawn 已经彻底销毁，但这名玩家的个人得分与所属队伍依然需要保留。顺着这组连贯的操作去读 Looman 的框架教程，就能顺藤摸瓜地看清：哪些状态应当跨过重生周期，哪些数据只属于眼前的这一具身体。



## 从一次重生看框架的分工

阅读 Looman 的框架指南时，可以把玩家在局内的完整经历拆解成按下开火键、阵亡、旁观和重生这四个关键时刻。面对具体业务里的每一条数据，与其死记硬背四个核心类的名称，不如向自己抛出两个排查问题：第一，这条数据需要跨过哪一次对象销毁？第二，联机环境下的哪台机器需要看见它？用这两个维度去筛选，状态的归属往往一目了然。

| 数据 | 适合的归属 | 设计理由 |
| --- | --- | --- |
| 打开菜单的输入意图 | 本人 PlayerController | 等待重生期间也能使用；其他玩家无需收到 |
| 当前身体的枪口位置 | Pawn 上的组件 | 更换身体后应重新绑定 |
| 需要展示给其他人的个人分数 | PlayerState 中适当声明复制的属性 | 在一次 Pawn 销毁后仍有意义 |
| 服务器判定比赛结束的规则及供客户端展示的结果 | GameMode 执行规则，GameState 记录需同步的比赛信息 | 客户端可获得公布的结果；判定留在服务端 |

上面这组划分是对 Looman 关于各对象生命周期与网络可见性讨论的具体应用。需要留意的是，仅仅把普通字段挂在 PlayerState 上并不会触发自动网络复制；此外，如果涉及跨地图旅行或断线重连等场景，也还需要另外编写处理逻辑。 [原文的 PlayerController、Pawn 和 PlayerState 小节](https://tomlooman.com/unreal-engine-gameplay-framework/)



## 把规则落实到一次指针更换

在相关的架构样例中，英雄的 PlayerState 负责构造能力系统组件（ASC）与属性集；当新的英雄角色取得该组件后，再把自身作为新的 Avatar 交接过去。下面这行初始化代码的参数，正好体现了所有权与执行体的分离：

```cpp
// 例中 PS 持有能力组件；this 指当前这具英雄身体。
// 角色换身后，归属和执行技能的身体可以拥有不同的生命周期。
PS->GetAbilitySystemComponent()->InitAbilityActorInfo(PS, this);
```

由于英雄更换了身体，能力的归属方与实际执行技能的物理身体便拥有了不同的生命周期。在联机同步时，服务端需要沿着 `PossessedBy` 检查一次初始化流程，客户端则需要沿着 `OnRep_PlayerState` 再检查一次。 [英雄服务端路径](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L88) · [客户端路径](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L279)如果开发者只在服务端完成初始化，这种实现虽然容易在单机环境下蒙混过关，到了联机状态下却会导致客户端的输入绑定找不到正确的 Avatar。与之相对，小兵单位让同一只 Actor 同时承担了归属者与执行体这两个角色，因此它们在状态清理与重建时的边界也完全不同。 [小兵对照](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Minions/GDMinionCharacter.cpp#L53)



## 可复现练习

为了验证上述生命周期与指针绑定逻辑，可以设计一套在双客户端与独立服务端环境下运行的观察实验。在每次记录日志时附加玩家标识，分别采集重生前后 PlayerState、Pawn 以及 ASC 的对象名称和网络角色，同时在拥有者窗口与旁观者窗口中对照观察个人分数与新身体的表现。

排查日志时可以根据现象分流定位：如果重生前后的 ASC 仍然是同一个实例，但技能冷却却消失了，下一步应当重点排查死亡逻辑中主动移除了哪些游戏效果；如果发现 ASC 变成了不同的实例，则应优先调查对象的创建时机与重新绑定流程。这套流程目前作为实验设计提出，尚无本项目的实际运行测量数据。
