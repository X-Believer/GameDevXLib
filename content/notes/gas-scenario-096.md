---
title: "看向天空时前进输入为何不会把角色推向空中？"
subtitle: "输入空间和移动约束应一致。"
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation MoveForward MoveRight"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDHeroCharacter.cpp · MoveForward", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L64"}, {"label": "GDHeroCharacter.cpp · MoveRight", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp#L65"}, {"label": "Epic Games · UCharacterMovementComponent::CallServerMove (UE 5.3)", "url": "https://dev.epicgames.com/documentation/unreal-engine/API/Runtime/Engine/GameFramework/UCharacterMovementComponent/CallServerMove?application_version=5.3"}]
related: ["gas-scenario-095", "gas-scenario-097", "gas-7"]
interviewScenario: "你给角色加俯仰自由的相机。有人直接用完整 ControlRotation 的前向量替换原代码，抬头时地面加速变弱。这里漏掉了哪个约束？"
---

## 知识点

输入空间和移动约束应一致。对地面角色，通常按相机 Yaw 构造水平轴，避免俯仰把输入投到竖直维度。

## 参考回答

本地 MoveForward 和 MoveRight 都使用 FRotator(0,Yaw,0) 构造平面方向。记录原输入向量、投影后的水平长度和不同 CameraPitch 下的加速度。保持地面模式投影，若要支持飞行，在飞行模式才将 Pitch 纳入并明确约束。分别用平视、抬头和俯视跑同样距离对照。

## 追问

使用手柄摇杆斜向输入时，应该在哪一层保留合理的模拟量强度？
