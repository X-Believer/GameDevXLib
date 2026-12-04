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
interviewScenario: "两名玩家在同一服务器上控制不同英雄。给样例跳跃类加成员变量 ChargeStart，先按的玩家后松手时却读到另一名玩家的起点。怎样把调用里的角色标识和能力对象身份区分开？"
---

## 知识点

能力实例策略决定一段 C++ 成员状态由谁共享。样例通用能力构造函数选 InstancedPerActor，但跳跃类随后覆盖成 NonInstanced。这条路径用能力类默认对象执行，单个成员变量没有每个使用者各自的一份。

## 参考回答

分别追踪跳跃按下和松开时的 Ability 对象、Avatar 和 SpecHandle。原来的跳跃能从调用传入的 ActorInfo 找到正确 Character，松键最终在对应角色上 StopJumping，所以无需保存每次按键的数据。如果增加蓄力，用每个角色独立的状态或适合的实例策略保存起点，并规定松开、取消、换角时如何清理。

让两个玩家以不同间隔交错按下再松开。记录设备输入时间、开始计时的存放对象和对应 Avatar，先确认每次都落在同一个玩家的记录里，再检验蓄力结果。这种交错测试比单人连跳更容易暴露对象共享。

## 追问

即使换成按 Actor 实例化，同一个角色允许多次重叠蓄力时还缺哪层标识？
