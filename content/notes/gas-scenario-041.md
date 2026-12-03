---
title: "陨石落点已经画出来了，为什么还要按一下确认？"
subtitle: "TargetActor 可以持续展示候选位置。"
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGameplayAbilityTargetActor_GroundTrace UGDGA_FireGun::EventReceived"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "README.md · AGameplayAbilityTargetActor_GroundTrace", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L2774"}, {"label": "README.md · UAbilitySystemComponent::TargetConfirm()", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L2781"}, {"label": "GDGA_FireGun.cpp · UGDGA_FireGun::EventReceived", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L46"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-040", "gas-scenario-042", "gas-9"]
interviewScenario: "想沿用陨石技能的地面指示圈做范围法术。美术看到圆圈就认为技能已经释放。如何解释预览、确认和取消各发生了什么？"
---

## 知识点

TargetActor 可以持续展示候选位置。确认方式决定何时产出可提交的目标数据，地面贴花本身只负责提示。

## 参考回答

README 把样例陨石的瞄准描述为 AGameplayAbilityTargetActor_GroundTrace 配地面贴花，并指出这个类不支持 Instant。采用 UserConfirmed 时，确认输入或 ASC 的 TargetConfirm 通知瞄准对象，取消输入或 TargetCancel 走另一条路径。为改版记录预览更新、确认回调与最终效果应用次数，先移动圆圈再取消，预期没有伤害。FireGun 则由蒙太奇事件生成投射物，排查时应分别跟踪各入口。

## 追问

如果确认当帧脚下地面已变为不可选择区域，你准备在哪里复核落点？
