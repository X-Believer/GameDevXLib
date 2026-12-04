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
interviewScenario: "英雄被加上了眩晕。服务器此时授予一个勾选 ActivateAbilityOnGranted 的被动，本来会在启动后挂上持续效果。解晕后技能仍在 ASC 列表里，效果却没有出现。怎样判断它在哪一步停住？"
---

## 知识点

能力被授予后，ASC 会持有一条 FGameplayAbilitySpec，其中的句柄可用来发起后续激活。被动的持续效果要等激活逻辑运行后才会出现。技能列表能证明授予成功，启动过程需要另外追踪。

## 参考回答

先在样例的 OnAvatarSet 确认本次 Spec 进入 ActivateAbilityOnGranted 分支。随后 TryActivateAbility(Spec.Handle, false) 尝试按当时的条件启动。通用能力的 ActivationBlockedTags 包含 State.Debuff.Stun，所以眩晕仍在时应先核对激活返回值。这段自动启动路径只执行一次。移除眩晕开放的是下一次尝试的资格，除非项目另行订阅并处理标签变化。

用同一 Spec 句柄串起三条日志，分别是授予、眩晕期间的自动尝试与眩晕移除。若设计要求补启动，在有执行权限的一侧处理眩晕标签归零，并确认 Spec 仍然存在且未在运行。施加两个眩晕来源，先移走其中一个，可验证重试确实等到最后一层眩晕消失。

## 追问

如果被动效果应在眩晕期间继续生效，你会在能力资格和效果存续中分别检查什么？
