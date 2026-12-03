---
title: "重放移动时为什么带了上一次的冲刺状态？"
subtitle: "SavedMove 可能池化再用，Clear 清除上一条记录，SetMoveFor 捕获当前输入，压缩与回放还需读取正确的那份历史记录。"
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation FGDSavedMove::Clear"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDCharacterMovementComponent.cpp · FGDSavedMove::Clear", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp#L95"}, {"label": "Epic Games · UCharacterMovementComponent::CallServerMove (UE 5.3)", "url": "https://dev.epicgames.com/documentation/unreal-engine/API/Runtime/Engine/GameFramework/UCharacterMovementComponent/CallServerMove?application_version=5.3"}]
related: ["gas-scenario-091", "gas-scenario-093", "gas-7"]
interviewScenario: "快速按冲刺又急停后，某些复用的 SavedMove 仍带冲刺位。你如何区分旧字段残留、编码错误和重放入口问题？"
---

## 知识点

SavedMove 可能池化再用，Clear 清除上一条记录，SetMoveFor 捕获当前输入，压缩与回放还需读取正确的那份历史记录。

## 参考回答

在 Clear 后、SetMoveFor 后和 GetCompressedFlags 中用序号记录双标志。示例 Clear 明确把两项布尔值置假，因此不急着改初值。如果捕获与压缩一致，则检查解包在服务器与纠正回放是否都用同一条 Move。PrepMoveFor 的自定义分支是空的，若扩展字段不经压缩标志恢复，要补并测这条路径。

## 追问

新增一个未纳入压缩位的浮点移动参数时，需要在哪些阶段存取？
