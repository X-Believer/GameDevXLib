---
title: "换成普通 AIController 后，敌方英雄失去整套技能"
subtitle: "AI 是控制方式。"
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation bWantsPlayerState true AGDHeroCharacter::PossessedBy AGDMinionCharacter::BeginPlay"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDHeroAIController.cpp · bWantsPlayerState = true", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/AI/GDHeroAIController.cpp#L8"}, {"label": "GDHeroCharacter.cpp · AGDHeroCharacter::PossessedBy", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L77"}, {"label": "GDMinionCharacter.cpp · AGDMinionCharacter::BeginPlay", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Minions/GDMinionCharacter.cpp#L47"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-051", "gas-scenario-053", "gas-11"]
interviewScenario: "同一关卡中 AI 英雄换控制器后没有技能，小兵照常行动。如何从 ASC 的宿主解释这个差异？"
---

## 知识点

AI 是控制方式。英雄和小兵可以使用同类控制逻辑，却有不同的 GAS 对象结构与初始化条件。

## 参考回答

项目的英雄 AIController 设置 bWantsPlayerState，英雄在 PossessedBy 拿到 AGDPlayerState 后才初始化 ActorInfo、属性和技能。小兵自己持有 ASC，在 BeginPlay 传入 this、this。分别记录新控制器是否生成正确类型的 PlayerState、两个 ASC 的 Owner 与 Avatar，再查授予的 Spec 数。建议先恢复英雄所需的 PlayerState 契约，然后单独比较 AI 行为树。

## 追问

如果只手工给敌方英雄补一个 ASC，哪个地方仍然会读取 PlayerState？
