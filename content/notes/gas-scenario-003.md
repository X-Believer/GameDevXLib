---
title: "被动技能已出现在列表，为什么解除眩晕后仍未启动？"
subtitle: "授予会建立 FGameplayAbilitySpec。"
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDGameplayAbility::OnAvatarSet ActivateAbilityOnGranted"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDGameplayAbility.cpp · UGDGameplayAbility::OnAvatarSet", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDGameplayAbility.cpp#L18"}, {"label": "GDGameplayAbility.cpp · ActivationBlockedTags.AddTag", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDGameplayAbility.cpp#L14"}, {"label": "GDGameplayAbility.h · ActivateAbilityOnGranted", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Public/Characters/Abilities/GDGameplayAbility.h#L32"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-002", "gas-scenario-004", "gas-1"]
interviewScenario: "角色处于眩晕时获得一个勾了 ActivateAbilityOnGranted 的被动技能。稍后眩晕消失，能力列表里有这个技能，预期的持续效果却没有出现。你会在哪里找启动记录？"
---

## 知识点

授予会建立 FGameplayAbilitySpec。自动激活是一次带条件的尝试。把阻塞标签移走只改变下一次激活能否通过。

## 参考回答

看 OnAvatarSet 是否进入开关分支，记录 Spec.Handle、TryActivateAbility 返回值及当时的标签。基类默认用 State.Debuff.Stun 阻止激活；这里调用 TryActivateAbility(Spec.Handle, false)，没有保存失败原因后定时重试的逻辑。若设计要求解晕后补启动，可在具备执行权限的一侧观察标签消失，确认同一 Spec 仍有效且尚未激活，再尝试一次。

## 追问

如果被动效果应在眩晕期间继续生效，你会在能力资格和效果存续中分别检查什么？
