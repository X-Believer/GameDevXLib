---
title: "主机换人正常，远端英雄却仍朝旧 Pawn 施法"
subtitle: "ASC 的 OwnerActor 和 AvatarActor 具有不同寿命。"
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGDHeroCharacter::PossessedBy AGDHeroCharacter::OnRep_PlayerState AGDPlayerController::OnPossess"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDHeroCharacter.cpp · AGDHeroCharacter::PossessedBy", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L77"}, {"label": "GDHeroCharacter.cpp · AGDHeroCharacter::OnRep_PlayerState", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L268"}, {"label": "GDPlayerController.cpp · AGDPlayerController::OnPossess", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerController.cpp#L94"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}, {"label": "Epic Games · Ability System Component and Attributes", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-component-and-gameplay-attributes-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-052", "gas-11"]
interviewScenario: "双人 PIE 中让客户端英雄死亡再复活。服务端技能正常，客户端一次施法仍取到旧角色的位置。哪两个对象的身份应该随重生保留或更换？"
---

## 知识点

ASC 的 OwnerActor 和 AvatarActor 具有不同寿命。能读到 PlayerState 上的属性，只能说明长期对象在。

## 参考回答

对照服务端 PossessedBy 和客户端 OnRep_PlayerState，英雄都用 InitAbilityActorInfo(PS, this) 接回同一 PlayerState 与当前 Pawn。建议在死亡前、观战时和新 Pawn 获得占有后分别记录世界、ASC、OwnerActor 和 AvatarActor。若新英雄已成为 Avatar，再查技能或组件是否另存了旧 Pawn 引用。只在 BeginPlay 初始化会漏掉客户端 PlayerState 后到的路径。

[项目源码节选，注释为本站补写](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L277-L281)。

```cpp
// 这里是客户端 OnRep_PlayerState 路径，复活后应把当前英雄作为 Avatar。
// Init ASC Actor Info for clients. Server will init its ASC when it possesses a new Actor.
AbilitySystemComponent->InitAbilityActorInfo(PS, this);

// Bind player input to the AbilitySystemComponent. Also called in SetupPlayerInputComponent because of a potential race condition.
```

## 追问

为什么使用监听主机自己的英雄验证，会漏掉这个问题？
