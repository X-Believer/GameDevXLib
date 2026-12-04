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
interviewScenario: "英雄正在引导一个带 Ability.NotCanceledByStun 的技能。施加眩晕后引导仍继续，用操作主动结束它，再趁眩晕还在重按同一技能，启动却被拒绝。哪两个检查分别负责这两个结果？"
---

## 知识点

眩晕可以影响两个不同的生命周期阶段。新眩晕能触发对已启动能力的取消筛选。已有眩晕也能成为下一次启动的阻塞条件。所读标签以及被检查的对象各自独立。

## 参考回答

看 PlayerState::StunTagChanged 的正计数分支。它按 Ability 选出要取消的活动能力，并通过 Ability.NotCanceledByStun 忽略某些类别，因此已经开始的引导可以继续。再次按下时走新的激活检查。通用能力构造设置的 ActivationBlockedTags 仍包含 State.Debuff.Stun，ASC 此时仍持有眩晕，故启动失败。

做两种测试并单独记录当前 ASC 的眩晕状态和正在执行的能力分类。先运行引导再施加眩晕，用来测中断。先施加眩晕再开始引导，用来测启动。若策划要求两种情况都豁免，分别实现两种策略，并补一次普通能力仍受影响的对照。

## 追问

对小兵也要生效时，你还会核对哪一个独立的眩晕回调？
