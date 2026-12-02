---
title: "读档后箱盖开着，为什么奖励还能再领一次？"
subtitle: "沿 Tom Looman 的篝火存档示例，区分世界物件、玩家记录和根据事实重建的画面。"
kind: "教程精读"
group: "游戏存档"
categories: ["engine","source","authors"]
sourceAuthors: ["Tom Looman","Epic Games"]
status: "原文与示例对读"
keywords: ["SaveGame","Serialize","ArIsSaveGame","OnActorLoaded","OnRep_LidOpened","InitGame","PlayerState","持久化","宝箱","存档版本","幂等"]
related: ["shuyang-projects","looman-framework-lifetime","lyra-pawn-init-states"]
sources:
  - label: "Tom Looman · Unreal Engine C++ Save System · 作者全文及示例"
    url: "https://tomlooman.com/unreal-engine-cpp-save-system/"
  - label: "Epic · Saving and Loading Your Game · 槽位与写入完成回调"
    url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/saving-and-loading-your-game-in-unreal-engine"
  - label: "Shuyang Xing · 学习项目的玩家加入与存档路径 · be43c84"
    url: "https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L352"
---

策划发现一个可以无限拿奖励的宝箱。玩家开箱，去篝火存档，再读档。箱盖确实是打开的，靠近却又出现领取提示。最先该查哪项数据？这道练习借用了 Tom Looman 的宝箱与篝火示例；重复发奖是本站设定的排错场景。作者的示例演示箱盖、世界物件位置和玩家货币如何保存。[教程原文及完整示例入口](https://tomlooman.com/unreal-engine-cpp-save-system/)

## 先回答每条事实属于谁

| 决策 | 本例中应能够回答的问题 | 不能仅凭什么推断 |
| --- | --- | --- |
| 奖励是否还在 | 这条世界记录属于哪个箱子？发奖是否全队共享？ | 箱盖当前旋转角度 |
| 谁领过奖励 | 如果是每人一次，哪位玩家领过哪个箱子？ | 本次加入顺序或当前 Pawn |
| 画面如何恢复 | 当前持久状态应呈现打开的箱盖，还是未打开的箱盖？ | 上次游玩的动画游标 |

这张表有一个容易忽视的设计分岔。全队只能取一次奖励时，在箱子记录中写“已领取”足够表达规则；每位玩家各取一次时，同一个布尔值无法同时表达甲已经领过、乙还没有领过。在决定序列化格式前，让设计者回答“甲开箱后，第一次加入的乙能不能领”，可以省下一次错误的数据迁移。

## 作者怎样复原一个世界对象

Looman 挑出支持接口的 Actor，为每个对象保存名称、变换和序列化后的属性数据。箱盖状态 `bLidOpened` 参加这次存档。恢复时先找到对应的已存在 Actor，把数据读回，再由 `OnActorLoaded` 调用更新箱盖姿态的函数。这样本机交互、网络状态变化及读档都可以走同一个表现更新入口。示例复用了 RepNotify 函数的实现，反序列化这条路径由作者显式调用。[作者原文的 Treasure Chest Example 与 Loading World State 两节](https://tomlooman.com/unreal-engine-cpp-save-system/)

下面是本站练习的伪代码，区分两种调用允许产生的副作用。伪代码假设奖励归整个队伍，只考虑一次本地状态操作。

```text
玩家交互：若奖励仍在，结算奖励，记下已领取，刷新箱盖
读档还原：应用已保存的领取状态，刷新箱盖
重复还原：再次应用同一状态，箱盖姿态相同，玩家余额相同
```

按这个约定，恢复十次也应给出相同的余额。若读档时直接调用“玩家交互”，就把一次性奖励也带进恢复路径。若只保存旋转角度，交互系统可能仍把这只漂亮的开箱模型当成满箱。

## 同一份档案里，有两种恢复时机

原文面向单个常驻关卡，在 `InitGame` 装回已有世界对象的数据，让之后的 `BeginPlay` 可以看到恢复后的值。玩家则可能晚些才加入。作者在新玩家启动期间恢复个人数据，等 Pawn 可用后再还原位置。示例在 PIE 里使用首条玩家记录作简化回退，因此在单人 PIE 里读对一次余额，并不能验证多人身份匹配。面试时可以提出两个账户用相反顺序重连，观察余额和位置是否仍各归其主。[作者原文的 Loading Player Data、GetPlayerData 与 Loading SaveGame before BeginPlay](https://tomlooman.com/unreal-engine-cpp-save-system/)

另一个时间点是文件真正写完。Epic 给出异步写槽位的完成回调，参数包括成功与否。若 UI 需要向玩家保证“可以退出了”，就应把提示连到这个结果。把拷贝世界状态、提交写盘请求和写盘完成分别记时，还可以查明长帧究竟来自采集还是 I/O。[Epic 的异步写入示例](https://dev.epicgames.com/documentation/en-us/unreal-engine/saving-and-loading-your-game-in-unreal-engine)

## 一个能区分旧存档和新地图的测试

用 A 版关卡存档，B 版在同一区域新增一个未开过的箱子。现在旧文件里没有这条记录：它可能是更新后才有的新箱，也可能是旧版本中已被销毁的物件。若系统一律销毁“文件里没写的对象”，新内容就无法出现。可给确实被消耗的对象记录稳定 ID 和删除状态，给档案加版本号，再明确没有记录时各版本如何处理。运行时生成的物件还需要可重建的身份和生成信息。这些是面向版本升级的设计练习；作者示例的范围是单个常驻关卡，文末专门列出了运行时生成、流式关卡和版本兼容的局限。[作者原文的 Limitations & Improvements](https://tomlooman.com/unreal-engine-cpp-save-system/)

## 项目追问：你自己的学习仓库把余额往哪边写？

看 Shuyang Xing 的 `Learning_ActionRoguelike` 提交 `be43c84`。在 `HandleStartingNewPlayer_Implementation` 中，C++ 路径调用 `SavePlayerState(CurrentSaveGame)`。再跟进它的默认实现，赋值方向是从刚加入的 PlayerState 写入 *内存中* 的存档对象。取一个具体状态就可以读出区别：假设磁盘载入的余额为 75，新 PlayerState 余额为 0，按这条原生路径走过后，内存记录会变为 0。更改磁盘文件还需要后续写槽位。这是固定版本的源码推导，蓝图可以覆盖该事件。[玩家加入路径](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L352) · [写入与读取的默认实现](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RoguePlayerState.cpp#L47)

追问第二层：把加入路径改为读取，是否就支持了双人读档？这个版本的存档类只有一个 `Credits` 字段。保存循环处理第一位符合类型的玩家后会退出，读取端的默认实现又是把存档余额当作增量加入。测试可设甲 75、乙 12，让乙先重连，再对同一 PlayerState 恢复两次。期望余额仍分别为 75 和 12。这样一组例子能同时暴露读取方向、身份匹配和重复调用的三个问题。[存档数据结构](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Public/RogueSaveGame.h#L29) · [写档时的玩家遍历](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L270)
