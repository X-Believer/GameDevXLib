---
title: "速度条读 600，角色却以 840 的上限跑，是谁说错了？"
subtitle: "Attribute 的基础值、聚合修改后的当前值和经过模式倍率后的移动上限是三个量。"
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation GetMoveSpeedBaseValue GetMaxSpeed"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDCharacterBase.cpp · GetMoveSpeedBaseValue", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L220"}, {"label": "GDCharacterMovementComponent.cpp · GetMaxSpeed", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp#L15"}, {"label": "Epic Games · UCharacterMovementComponent::CallServerMove (UE 5.3)", "url": "https://dev.epicgames.com/documentation/unreal-engine/API/Runtime/Engine/GameFramework/UCharacterMovementComponent/CallServerMove?application_version=5.3"}]
related: ["gas-scenario-093", "gas-scenario-095", "gas-7"]
interviewScenario: "玩家基础速度为 600，界面显示 600。打开冲刺后移动组件日志显示上限 840，策划认为显示取值有误。你怎样定义三种速度？"
---

## 知识点

Attribute 的基础值、聚合修改后的当前值和经过模式倍率后的移动上限是三个量。角色瞬时速度还受加速度、地形和约束影响。

## 参考回答

GetMoveSpeedBaseValue 读属性数据的 BaseValue，GetMoveSpeed 返回当前属性值。GetMaxSpeed 会在受控状态下返回 0 或按冲刺/ADS 修改当前值。先明确 UI 的字段叫基础、当前还是最终上限。用基准 600、加速效果、冲刺三组分别打印四个量，避免把瞬时速度拿来判断倍率是否正确。

## 追问

显示建筑内减速时，你会让哪一个字段驱动动画混合？
