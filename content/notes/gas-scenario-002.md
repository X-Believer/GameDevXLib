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
interviewScenario: "两个互动技能都属于 Ability.Skill。技能 A 是持续开门，动作还在播放时又按下技能 B 的搜查键。虽然两个能力都配置了 Ability.Skill 启动阻塞，B 仍然进了激活。该检查哪一个标签容器？"
---

## 知识点

分类标签挂在能力上，用来说明这个技能属于哪类。ActivationBlockedTags 检查激活者当前拥有的标签，这些标签可来自其他活动能力或 Gameplay Effect。题目缺的一步是让技能 A 的运行状态出现在两者共用的 ASC 上。

## 参考回答

打开示例的 GDGA_FireGun 构造函数。它把同一个 Ability1Tag 加到 AbilityTags 和 ActivationOwnedTags，并配置对父标签 Ability.Skill 的启动阻塞。复制 AbilityTags 只会保留分类。A 正在执行时需要从 ActivationOwnedTags 或明确的状态效果给 ASC 增加匹配标签，B 的检查才有东西可读。若想表达只限开门与搜查的互斥，可以选一个范围更小的公共状态标记。

让 A 保持激活，然后分别记录 A 的能力分类与 ASC 上的拥有标签，尝试激活 B。结束 A 再试一次。如果父标签过宽，补测一个按设计应与 A 并行的技能。这样既能看见互斥在哪里建立，也能发现误伤的能力。

## 追问

若公共父标签取得过宽，哪类本应可以共存的交互会被连带阻止？
