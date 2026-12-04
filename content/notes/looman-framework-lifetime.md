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

玩家按下开火键，打完这一轮后阵亡，先旁观，再控制新角色。上一具 Pawn 已经销毁，这名玩家的得分和队伍却还该留着。跟着这几个操作读 Looman 的框架教程，可以逐项定位哪些状态跨过重生，哪些只够用在眼前的角色身上。

## 从一次重生看框架的分工

读这篇教程时，把玩家按下开火键、阵亡、旁观、重生写成四个时刻。对每条数据问两个问题：它应跨过哪一次对象销毁？哪台机器需要看见它？用这两列比背四个类名更容易找到归属。

| 数据 | 适合的归属 | 设计理由 |
| --- | --- | --- |
| 打开菜单的输入意图 | 本人 PlayerController | 等待重生期间也能使用；其他玩家无需收到 |
| 当前身体的枪口位置 | Pawn 上的组件 | 更换身体后应重新绑定 |
| 需要展示给其他人的个人分数 | PlayerState 中适当声明复制的属性 | 在一次 Pawn 销毁后仍有意义 |
| 服务器判定比赛结束的规则及供客户端展示的结果 | GameMode 执行规则，GameState 记录需同步的比赛信息 | 客户端可获得公布的结果；判定留在服务端 |

这张表是对 Looman 各对象生命周期和可见性讨论的应用。把普通字段放在 PlayerState 上不会自动复制，跨地图旅行、断线重连也要另外处理。[原文的 PlayerController、Pawn 和 PlayerState 小节](https://tomlooman.com/unreal-engine-gameplay-framework/)

## 把规则落实到一次指针更换

样例让英雄的 PlayerState 构造 ASC 与属性集，英雄取得该组件后，交给它新的 Avatar。下面一行可以逐个参数解释。

```cpp
// 例中 PS 持有能力组件；this 指当前这具英雄身体。
// 角色换身后，归属和执行技能的身体可以拥有不同的生命周期。
PS->GetAbilitySystemComponent()->InitAbilityActorInfo(PS, this);
```

在服务端沿 PossessedBy 查看一次，在客户端再沿 OnRep_PlayerState 查看一次。只在服务端初始化的实现容易在单机通过，却让客户端输入绑定找不到正确的 Avatar。小兵则让同一只 Actor 同时承担两个角色，因此清理与重建的边界不同。[英雄服务端路径](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L88) · [客户端路径](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L279) · [小兵对照](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Minions/GDMinionCharacter.cpp#L53)

## 可复现练习

在两个客户端和独立服务端各记录重生前后 PlayerState、Pawn、ASC 的对象名和网络角色，给每次日志加玩家标识。分别在拥有者和旁观者窗口看分数与新身体。若 ASC 相同但冷却消失，下一步查死亡逻辑主动移除了哪些效果；若 ASC 不同，应先调查对象创建与重新绑定。以上是实验设计，尚无本项目的运行测量。
