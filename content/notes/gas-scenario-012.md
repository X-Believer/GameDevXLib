---
title: "施法中途能抗眩晕，眩晕期间却不能重新施法"
subtitle: "AbilityTags 描述正在运行的能力，CancelAbilities 可以用它筛选对象。"
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGDPlayerState::StunTagChanged AGDMinionCharacter::StunTagChanged"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDPlayerState.cpp · AGDPlayerState::StunTagChanged", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L165"}, {"label": "GDGameplayAbility.cpp · ActivationBlockedTags.AddTag", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDGameplayAbility.cpp#L14"}, {"label": "GDMinionCharacter.cpp · AGDMinionCharacter::StunTagChanged", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Minions/GDMinionCharacter.cpp#L81"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-011", "gas-scenario-013", "gas-1"]
interviewScenario: "一个持续吟唱的能力有 Ability.NotCanceledByStun。英雄被眩晕时吟唱继续；主动结束吟唱，再按键却启动失败。这是同一条规则自相矛盾吗？"
---

## 知识点

AbilityTags 描述正在运行的能力，CancelAbilities 可以用它筛选对象。ActivationBlockedTags 用来检查持有者此刻可否开始一轮新激活。

## 参考回答

沿 PlayerState::StunTagChanged 看正计数分支，取消标签是 Ability，忽略标签是 Ability.NotCanceledByStun。随后检查通用能力构造函数，它仍把拥有者的 State.Debuff.Stun 列入启动阻塞。把试验分成“已经运行时获得眩晕”和“持有眩晕时再按下”两次。若策划要求两种都豁免，应分别调整中断与启动策略。

## 追问

对小兵也要生效时，你还会核对哪一个独立的眩晕回调？
