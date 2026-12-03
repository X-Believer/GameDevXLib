---
title: "为什么换成普通 CharacterMovement 后，预测位不见了？"
subtitle: "自定义 SavedMove 不是只要能编译就会被调用。"
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation GetPredictionData_Client AllocateNewMove"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDCharacterMovementComponent.cpp · GetPredictionData_Client", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp#L59"}, {"label": "GDCharacterMovementComponent.cpp · AllocateNewMove", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp#L163"}, {"label": "Epic Games · UCharacterMovementComponent::CallServerMove (UE 5.3)", "url": "https://dev.epicgames.com/documentation/unreal-engine/API/Runtime/Engine/GameFramework/UCharacterMovementComponent/CallServerMove?application_version=5.3"}]
related: ["gas-scenario-092", "gas-scenario-094", "gas-7"]
interviewScenario: "一个继承自英雄的角色改用了团队的通用移动组件，GAS 属性还在，冲刺预测却失效。怎样核对构造类型和预测数据类型？"
---

## 知识点

自定义 SavedMove 不是只要能编译就会被调用。组件实例类型、客户端预测数据类型、分配 Move 的类型必须连成一条链。

## 参考回答

样例覆写 GetPredictionData_Client 来创建 FGDNetworkPredictionData_Client，由它的 AllocateNewMove 创建 FGDSavedMove。先打印实际 CharacterMovement 的类名、预测数据构造命中和 Move 分配次数。如果新组件没有沿用这条链，压缩位自然不会写出。修复构造或在共同基类集成，并用快启停复测服务器能否解码。

## 追问

如何在开发构建检测角色实例实际拿到了错误的移动组件？
