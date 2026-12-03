---
title: "更换身体后，为什么角色初始技能被清除，装备授予的同类技能仍在？"
subtitle: "能力类描述行为，SpecHandle 区分授予实例。"
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGDCharacterBase::AddCharacterAbilities AGDCharacterBase::RemoveCharacterAbilities this"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDCharacterBase.cpp · AGDCharacterBase::AddCharacterAbilities", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L274"}, {"label": "GDCharacterBase.cpp · AGDCharacterBase::RemoveCharacterAbilities", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L47"}, {"label": "GDCharacterBase.cpp · Spec.SourceObject == this", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L58"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-073", "gas-scenario-075", "gas-11"]
interviewScenario: "给同一英雄通过两个来源授予同一能力类，然后杀死并重生。如何检查哪份 Spec 应随 Pawn 消失？"
---

## 知识点

能力类描述行为，SpecHandle 区分授予实例。项目清理角色初始技能同时比较来源对象和类列表。

## 参考回答

AddCharacterAbilities 用当前角色作为 SourceObject，并在服务端授予。RemoveCharacterAbilities 检查权限和已授予标志，先收集 SourceObject 等于当前角色且类在 CharacterAbilities 中的句柄，再第二遍 ClearAbility。用两个不同来源对象记录同类 Spec 的句柄，比较死亡前、新角色重新授予前后。装备自己的卸载路径应处理其授予项。取消当前执行与彻底移除 Spec 也应分别检查。

## 追问

如果某个装备错误地把 Pawn 当作自己的 SourceObject，现有过滤条件会怎样分类？
