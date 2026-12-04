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
interviewScenario: "英雄剩 20 点法力，上限 100。让临时控制器接管这具仍存活的 Pawn，再交还给原玩家。法力在重新接管时跳到 100。沿 UE 5.3 样例的服务器流程，怎样找出哪一步把换控当成了重生？"
---

## 知识点

在这个样例中，玩家的能力系统组件（ASC）及属性集挂在 PlayerState。当前英雄 Pawn 是 Avatar，也就是技能在场景里实际操作的身体。接管后需要重新确认这两个对象的绑定。是否重置法力由项目的生成规则决定。

## 参考回答

从服务器的 PossessedBy 向下追踪。它从 PlayerState 取得 ASC，用 InitAbilityActorInfo 把当前 Pawn 绑定为 Avatar。随后 InitializeAttributes 应用默认属性，代码又清除死亡标签，并调用 SetMana(GetMaxMana())，同一段也把生命和耐力写满。这个样例把每次接管当成生成或重生。换控还能进入这段逻辑，法力就会被写回上限。客户端 OnRep_PlayerState 也有相近的初始化，排查时要分开记双方读数。

验证时分别测试首次生成、死亡后重生、存活换控。记录服务器上的 Pawn 和 PlayerState 标识、接管前的 Mana、InitializeAttributes 之后的 Mana，以及 SetMana 写入的值。这样可以分清默认效果与显式写满各改了什么。修在能区分进入原因的服务器路径，让 ActorInfo 重绑和重生恢复各自按条件执行。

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
