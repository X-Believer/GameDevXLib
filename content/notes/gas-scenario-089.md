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

本地 GetMaxSpeed 先检查死亡与眩晕，然后先判断冲刺，再判断 ADS，因此双键必走冲刺。本轮可把优先级显式定义后在组件共同决策点处理，保持客户端预测与服务端模拟使用同样规则。按住两键、切换先后顺序、分别松键，检查最大速度和实际速度，不能只看摄像机 FOV。

## 追问

设计若允许混合倍率，如何防止 ADS 期间按冲刺变成比无 ADS 更快？
