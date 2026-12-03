---
title: "昏迷已解除，为什么冲刺还是不生效？"
subtitle: "UI 是否显示图标、角色是否具有标签、生命状态是否有效彼此可能错位。"
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation GetMaxSpeed"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDCharacterMovementComponent.cpp · State.Debuff.Stun", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp#L29"}, {"label": "GDCharacterMovementComponent.cpp · GetMaxSpeed", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp#L15"}, {"label": "Epic Games · UCharacterMovementComponent::CallServerMove (UE 5.3)", "url": "https://dev.epicgames.com/documentation/unreal-engine/API/Runtime/Engine/GameFramework/UCharacterMovementComponent/CallServerMove?application_version=5.3"}]
related: ["gas-scenario-094", "gas-scenario-096", "gas-7"]
interviewScenario: "一次眩晕结束时，客户端 UI 的眩晕图标已经消失，但角色速度仍为 0。如何判断是标签仍存在、ASC 取错，还是死亡状态没有同步？"
---

## 知识点

UI 是否显示图标、角色是否具有标签、生命状态是否有效彼此可能错位。最大速度查询中这些门控条件早于模式请求。

## 参考回答

记录 GetMaxSpeed 命中哪个早退，先查 IsAlive 再查查询的 State.Debuff.Stun。针对同一个 Owner 打印 ASC、标签计数和 MoveSpeed，不使用 UI 的图标状态代替标签。若只有一端残留，分别看权威端效果移除和客户端接收时机。测试眩晕在冲刺中施加和结束两次路径。

## 追问

解除眩晕应自动恢复按住的冲刺请求，还是强制重新按键？
