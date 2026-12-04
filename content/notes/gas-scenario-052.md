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
interviewScenario: "同一张地图既有 AI 控制的英雄，也有小兵。把敌方英雄的 Controller 换成团队的通用 AIController 后，它仍有角色模型，却拿不到启动能力。小兵保持正常。先检查哪个依赖？"
---

## 知识点

控制器决定谁在驱动角色。这个样例还将英雄和小兵的 ASC 放在不同位置。英雄的能力、属性依托 PlayerState，小兵把 ASC 建在自己的 Character 上，所以换控制器可能只影响英雄的初始化。

## 参考回答

查看英雄用的 AIController，它设置 bWantsPlayerState。再沿英雄 PossessedBy 观察是否拿到了 AGDPlayerState。样例在成功取得它之后才接线 ASC、设置 ActorInfo、初始化属性并发放技能。小兵直接在自己的 BeginPlay 传 this、this，所以不依赖该条件。

在服务端让同一个英雄先后用原版与通用控制器，分别记录 PlayerState 的类、ASC 所在对象、Owner、Avatar 和实际授予数。确认初始化路径成立以后，再比较行为树是否发了技能请求。

## 追问

如果只手工给敌方英雄补一个 ASC，哪个地方仍然会读取 PlayerState？
