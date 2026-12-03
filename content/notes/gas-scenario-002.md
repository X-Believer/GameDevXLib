---
title: "给两个施法技能都加了分类标签，为何先后仍能同时启动？"
subtitle: "一个标签可以标识能力本身，也可以由活动能力授予执行者。"
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDGA_FireGun.cpp · ActivationOwnedTags.AddTag(Ability1Tag)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L17"}, {"label": "GDGA_FireGun.cpp · ActivationBlockedTags.AddTag", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L19"}, {"label": "GDGA_FireGun.cpp · AbilityTags.AddTag(Ability1Tag)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L16"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-001", "gas-scenario-003", "gas-1"]
interviewScenario: "做一对互斥的交互技能。参照样例给两者各加 Ability.Skill 的子标签，也都在 ActivationBlockedTags 加了父标签，第二个技能还是能开始。还少了哪条状态来源？"
---

## 知识点

一个标签可以标识能力本身，也可以由活动能力授予执行者。阻止新激活时，要明确查询的是哪一方的标签容器。

## 参考回答

打开示例技能构造函数，它把同一个 Ability1Tag 分别加入 AbilityTags 和 ActivationOwnedTags，并用 Ability.Skill 阻挡新激活。仅复制第一项会给能力分类，无法在持有者上建立本次激活的活动标记。让技能 A 保持活动，比较 A 的能力标签与 ASC 的拥有标签，再尝试 B；结束 A 后重复。若两者需共享互斥约定，应让每个参与者在活动期间维护相应标记。

## 追问

若公共父标签取得过宽，哪类本应可以共存的交互会被连带阻止？
