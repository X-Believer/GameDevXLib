---
title: "训练木箱有 ASC 和生命值，为什么不能直接当成角色挨打？"
subtitle: "属性集可以用于多种 Avatar，具体反馈代码仍可能依赖项目角色类型。"
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation TargetCharacter if"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDAttributeSetBase.cpp · TargetCharacter = Cast<AGDCharacterBase>(TargetActor)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L63"}, {"label": "GDAttributeSetBase.cpp · if (!TargetCharacter->IsAlive())", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L123"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-049", "gas-9"]
interviewScenario: "原来只能打角色，现在想让普通 Actor 也携带同一个属性集。仅实现 AbilitySystemInterface 并设置 Avatar 后，伤害回调里还潜藏着什么假设？"
---

## 知识点

属性集可以用于多种 Avatar，具体反馈代码仍可能依赖项目角色类型。有生命值和具备角色动画接口分别是两项要求。

## 参考回答

沿 PostGameplayEffectExecute 查 TargetCharacter，它由 Avatar 强转 AGDCharacterBase 得出。首次查询 WasAlive 有空指针判断，随后却出现未判空的 TargetCharacter->IsAlive()，即使对应分支只剩注释，源码依然写有这次调用。先明确哪些目标可受伤。若木箱应扣血，把生命结算做成不依赖角色的路径，仅在有效角色上做受击、动画等奖励判定，木箱破坏走自己的逻辑。用活英雄、已死英雄和木箱验证，并检查奖励只在预期目标上发放。

## 追问

若可破坏物也需要掉落奖励，你会抽取哪项能力接口，同时让它不依赖角色动画？
