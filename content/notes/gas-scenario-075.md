---
title: "新关卡里只有敌方英雄不能重生，玩家仍然正常"
subtitle: "玩家和 AI 共用死亡入口、观察者与定时器，却从不同来源选择出生位置。"
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGASDocumentationGameMode::BeginPlay"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GASDocumentationGameMode.cpp · AGASDocumentationGameMode::BeginPlay", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/GASDocumentationGameMode.cpp#L46"}, {"label": "GASDocumentationGameMode.cpp · EnemySpawnPoint->GetActorTransform()", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/GASDocumentationGameMode.cpp#L86"}, {"label": "GASDocumentationGameMode.cpp · FindPlayerStart(Controller)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/GASDocumentationGameMode.cpp#L68"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-074", "gas-11"]
interviewScenario: "复制关卡并重命名敌方出生点之后，玩家能重生，敌方英雄在计时结束时出错。如何用相同的死亡脚本定位这处分支差异？"
---

## 知识点

玩家和 AI 共用死亡入口、观察者与定时器，却从不同来源选择出生位置。可从首次出现差异的阶段向上追溯。

## 参考回答

GameMode 的 BeginPlay 遍历 Actor，以 GetName() 恰好等于 EnemyHeroSpawn 来缓存敌方点。RespawnHero 给玩家调用 FindPlayerStart，AI 则直接取 EnemySpawnPoint 的变换。用原关卡和重命名关卡各复现一次，记录启动时找到的点、控制器种类与计时器回调。建议用关卡可配置引用或显式标记，加上缺失及多点诊断，再覆盖出生失败时观察者能否保留。

## 追问

若新英雄类本身加载失败，什么证据能把它与出生点丢失区分开？
