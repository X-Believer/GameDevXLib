---
title: "两名英雄同时长按跳跃，蓄力时间互相覆盖"
subtitle: "项目的通用能力默认按 Actor 实例化，跳跃类在自己的构造函数改为 NonInstanced。"
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation EGameplayAbilityInstancingPolicy::NonInstanced UGDGA_CharacterJump::InputReleased EGameplayAbilityInstancingPolicy::InstancedPerActor"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDGA_CharacterJump.cpp · EGameplayAbilityInstancingPolicy::NonInstanced", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDGA_CharacterJump.cpp#L11"}, {"label": "GDGA_CharacterJump.cpp · UGDGA_CharacterJump::InputReleased", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDGA_CharacterJump.cpp#L41"}, {"label": "GDGameplayAbility.cpp · EGameplayAbilityInstancingPolicy::InstancedPerActor", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDGameplayAbility.cpp#L11"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-008", "gas-scenario-010", "gas-1"]
interviewScenario: "在原跳跃类中新加一个成员变量，按下时存蓄力起点，松开时计算时长。同一服务器上两个玩家交错按键，后释放者读到了别人的起点。这个改动违反了哪条实例约束？"
---

## 知识点

项目的通用能力默认按 Actor 实例化，跳跃类在自己的构造函数改为 NonInstanced。非实例化能力不能把共享对象成员当成每个使用者的会话状态。

## 参考回答

从跳跃构造函数核对最终策略，记录能力对象、SpecHandle 和 Avatar。原版从每次调用传入的 ActorInfo 找 Character，释放时在对应 Avatar 上 StopJumping，本身无需保存持有时长。新逻辑可把起点存入每个角色的状态，或采用合适的实例策略并明确重入和取消时的清理。用两名玩家交错按下、逐一释放检查互不覆盖。

## 追问

即使换成按 Actor 实例化，同一个角色允许多次重叠蓄力时还缺哪层标识？
