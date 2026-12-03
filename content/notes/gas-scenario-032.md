---
title: "另一个技能还在收尾，开火输入为什么被挡住？"
subtitle: "AbilityTags 描述能力，ActivationOwnedTags 表示激活期间拥有的标签，ActivationBlockedTags 检查能否激活。"
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDGA_FireGun.cpp · ActivationBlockedTags.AddTag", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L19"}, {"label": "GDGA_FireGun.cpp · ActivationOwnedTags.AddTag", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L17"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-031", "gas-scenario-033", "gas-9"]
interviewScenario: "一种新增技能占用 Ability.Skill 下的子标签，角色还能移动但不能开火。你会先检查哪组标签？"
---

## 知识点

AbilityTags 描述能力，ActivationOwnedTags 表示激活期间拥有的标签，ActivationBlockedTags 检查能否激活。父标签匹配会覆盖其子标签。

## 参考回答

开火构造函数同时把 Ability.Skill.Ability1 加入能力标签和激活持有标签，并以 Ability.Skill 作为阻断条件。先在失败时抓角色 ASC 实际拥有的标签，再查它们由哪个活动能力或效果持有、何时释放。单独给另一个能力写分类标签并不等同于让角色持有它。分别用仅有分类标签、实际持有子标签、子标签已移除三组做对照。

## 追问

若只有装填应该排斥开火，如何缩小标签范围而保留其他技能的并行？
