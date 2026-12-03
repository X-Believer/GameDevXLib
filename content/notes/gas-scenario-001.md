---
title: "同一个英雄重新被接管，为什么法力突然满了？"
subtitle: "ActorInfo 绑定描述谁拥有能力、谁在场景中执行能力。"
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGDHeroCharacter::PossessedBy AGDHeroCharacter::OnRep_PlayerState"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDHeroCharacter.cpp · AGDHeroCharacter::PossessedBy", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L77"}, {"label": "GDHeroCharacter.cpp · AGDHeroCharacter::OnRep_PlayerState", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L268"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}, {"label": "Epic Games · Ability System Component and Attributes", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-component-and-gameplay-attributes-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-002", "gas-1"]
interviewScenario: "给幸存的英雄临时换控制器，再让原玩家接管。角色没有死亡，法力却从 20/100 变成 100/100。哪一步混淆了接管和重生？"
---

## 知识点

ActorInfo 绑定描述谁拥有能力、谁在场景中执行能力。这个绑定可以因接管而更新。是否补满资源属于游戏规则，需要独立的触发条件。

## 参考回答

沿服务器的 PossessedBy 跟踪。它取 PlayerState 的 ASC，以 PS 和当前 Pawn 初始化 ActorInfo，然后应用 DefaultAttributes、清 DeadTag，再把生命、法力、耐力写到各自上限。客户端 OnRep_PlayerState 也有相似流程。建议记录接管前、初始化后、SetMana 后的三次读数；让首次生成、死亡重生、存活换控走同一测试，确认只有设计指定的情形补满。

![同一 PlayerState 持有 ASC，重生时替换 Avatar。](/labs/gas-scenarios/actor-info.svg)

[项目源码节选，注释为本站补写](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L86-L90)。

```cpp
// 第一个参数是长期拥有者 PlayerState，this 是本次被接管的 Pawn。
// AI won't have PlayerControllers so we can init again here just to be sure. No harm in initing twice for heroes that have PlayerControllers.
PS->GetAbilitySystemComponent()->InitAbilityActorInfo(PS, this);

// Set the AttributeSetBase for convenience attribute functions
```

## 追问

如果只在客户端恢复旧法力，下一次服务器同步时会看到什么？
