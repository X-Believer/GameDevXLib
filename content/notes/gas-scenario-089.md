---
title: "同时冲刺和瞄准，为什么跑得更快？"
subtitle: "输入标志记录请求，优先级属于移动规则。"
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation GetMaxSpeed"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDCharacterMovementComponent.cpp · GetMaxSpeed", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp#L15"}, {"label": "Epic Games · UCharacterMovementComponent::CallServerMove (UE 5.3)", "url": "https://dev.epicgames.com/documentation/unreal-engine/API/Runtime/Engine/GameFramework/UCharacterMovementComponent/CallServerMove?application_version=5.3"}]
related: ["gas-scenario-088", "gas-scenario-090", "gas-7"]
interviewScenario: "玩家按住冲刺再按住瞄准，速度仍为基础值的 1.4 倍。设计预期瞄准优先。你会先改输入和动画，还是速度决策？"
---

## 知识点

输入标志记录请求，优先级属于移动规则。角色状态、GAS 属性速度和模式倍率是不同层，过早清掉输入会影响松键后恢复。

## 参考回答

按住两键时，从日志看 `GetMaxSpeed` 走到了第一个满足的模式。它先检查角色是否存活、有没有眩晕，再先看冲刺，最后才看 ADS，所以冲刺倍率 1.4 已经返回。若设计希望瞄准优先，把优先级放在移动组件判断，并让客户端预测和服务端模拟使用同一条规则。

+分别以两种顺序按住双键，再各松开一个。记录移动上限和实际速度，检查瞄准状态是否覆盖冲刺，以及松开瞄准后能否恢复仍按着的冲刺。只观察摄像机视野看不出速度分支。

## 追问

设计若允许混合倍率，如何防止 ADS 期间按冲刺变成比无 ADS 更快？
