---
title: "Lyra 里角色已经生成，本地输入为什么还要等？"
subtitle: "沿 UE 5.6 样例的 PlayerState 复制、Pawn 扩展与英雄组件，找出初始化停在哪个条件。"
kind: "教程精读"
group: "Gameplay Framework"
categories: ["engine","source"]
sourceAuthors: ["Epic Games"]
status: "全文与源码对照"
keywords: ["Lyra", "Game Framework Component Manager", "DataAvailable", "DataInitialized", "GameplayReady", "OnRep_PlayerState", "PawnData", "Enhanced Input", "初始化", "重生", "网络复制"]
related: ["gas-1","looman-framework-lifetime","ue-gameplay-timer-cadence"]
sources:
  - label: "Epic · Game Framework Component Manager · 初始化与 Lyra 示例"
    url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/game-framework-component-manager-in-unreal-engine"
  - label: "Epic · Lyra Sample Game · 样例获取入口与系统说明"
    url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/lyra-sample-game-in-unreal-engine"
---

打开两个客户端。一名玩家重生后，新角色已经显示在双方屏幕上，只有操控自己的那一端暂时收不到输入。此时把两个角色的初始化阶段写在同一张记录里。远端代理不需要这台机器上的输入组件，本地角色却要等到相关依赖就绪。

## 同一个 Pawn，三种观察者

你在第二个客户端看见队友，队友走动正常，自己的新角色却偶尔按键无效。给两个 Pawn 都加一句“等待本地输入组件”会让问题更难查：远端队友在这台机器上根本没有本地玩家输入可等。本篇用 Epic 的组件管理器文档对读 LyraStarterGame 的 UE 5.6 本地源码，解开这两个角色为什么需要不同的初始化条件。[Epic 的初始化系统说明](https://dev.epicgames.com/documentation/en-us/unreal-engine/game-framework-component-manager-in-unreal-engine)

在样例的 `Source/LyraGame/Character/LyraHeroComponent.cpp` 找 `CanChangeInitState`。英雄组件要进入 `DataAvailable`，先要求能找到 Lyra PlayerState；若 Pawn 属于权威端或自主代理，还要核对控制器和 PlayerState 的拥有关系。只有本地控制的非机器人角色同时要求本地玩家和输入组件存在。于是“已经生成”可以同时为真，“有资格绑定输入”仍因网络角色而异。[获取同版本 Lyra 样例](https://dev.epicgames.com/documentation/en-us/unreal-engine/lyra-sample-game-in-unreal-engine)

## 两个组件怎样互相等待而又能继续

在 `LyraPawnExtensionComponent.cpp` 找 `HaveAllFeaturesReachedInitState`。Pawn 扩展需要同 Pawn 上的相关已注册功能抵达 `DataAvailable` 才继续初始化。回到英雄组件，它再等待 Pawn 扩展达到 `DataInitialized`。前一条件只等同伴准备好数据，后一条件才等扩展完成初始化，两者处在不同的阶段。如果把第一条件也改成等所有同伴 *初始化完毕*，就可能写出互相都走不了的依赖。[Epic 给出的 Lyra 状态推进顺序](https://dev.epicgames.com/documentation/en-us/unreal-engine/game-framework-component-manager-in-unreal-engine)

下面是本站的排错伪代码。用它设计日志字段时，可以在同一帧给出两个有用的信息：这次要跨过哪一步，以及哪一条条件尚未满足。

```text
本地真人玩家 + 输入组件缺失 → 保持 Spawned；记录缺少 InputComponent
远端模拟代理 + PlayerState 已到 → 按远端自身条件检查 DataAvailable
英雄组件准备推进至 DataInitialized → 查询 PawnExtension 当前阶段
收到新的复制或初始化事件 → 只重查仍可推进的阶段
```

## 看哪几个回调能查出偶发故障？

打开 `LyraCharacter.cpp` 的 `OnRep_PlayerState` 与 `SetupPlayerInputComponent`，再跟到 Pawn 扩展的对应方法；两条路径都会重新检查初始化。配置数据复制完毕时，`OnRep_PawnData` 也会触发检查。在 `ULyraHeroComponent::HandleChangeInitState` 可以继续找到 ASC 的绑定与本地输入初始化。调试的核心是记录**哪个回调带来了此前缺的那条数据**。单看 BeginPlay 的调用顺序无法回答这个问题。

用双人 PIE 在拥有者与观察者两边各记一份日志。记录网络角色、是否本地控制、是否机器人、Pawn/Controller/PlayerState 的对象名、当前阶段及准备跨入的下一阶段；重生一次，再核对 ASC 的 Avatar 指向。若客户端的旧 Pawn 比新 Pawn 晚销毁，重点读 `InitializeAbilitySystem` 对现有 Avatar 的检查，以及 `UninitializeAbilitySystem` 清理之前如何确认自己仍是 Avatar。

这是源码走读与待执行的复现实验。Epic 说明 5.0 版 Lyra 早于这套初始化状态流程；核查旧项目时先看引擎和样例版本。移植这套思想时，最值得保留的是可查询的阶段、按网络角色定义的就绪条件，以及数据抵达时重查的入口。[Epic 的 Lyra 版本说明](https://dev.epicgames.com/documentation/en-us/unreal-engine/game-framework-component-manager-in-unreal-engine)
