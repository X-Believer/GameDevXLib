---
title: "卸下装备后，为什么一个旧技能仍然响应输入？"
subtitle: "CharacterAbilities 是启动清单。"
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGDCharacterBase::RemoveCharacterAbilities this"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDCharacterBase.cpp · AGDCharacterBase::RemoveCharacterAbilities", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L47"}, {"label": "GDCharacterBase.cpp · Spec.SourceObject == this", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L58"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-029", "gas-scenario-031", "gas-9"]
interviewScenario: "新增物品授予技能后复用角色的 RemoveCharacterAbilities。换掉一把枪，旧枪的技能仍留在列表。如何定位？"
---

## 知识点

CharacterAbilities 是启动清单。技能类、技能 Spec 和授予来源不是同一个身份，两个物品可授予同类能力。

## 参考回答

本地移除会同时检查 Spec.SourceObject == this 与能力类在 CharacterAbilities 中，先收集句柄再 ClearAbility。若新设计的 SourceObject 是武器，它不会通过角色来源条件。建议物品持有服务端授予的具体句柄，卸下时先按设计处理其活跃任务，再撤销那次授予。记录换装前后两个同类 Spec 的句柄和 SourceObject，确认保留的一把仍能开火。

## 追问

快速丢下又拾起同一实例时，如何避免上一次移除误删新授予？
