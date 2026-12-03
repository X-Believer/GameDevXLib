---
title: "侧面打中角色，为什么总播正面受击？"
subtitle: "命中位置可用于在目标局部坐标中划分前后左右。"
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGDCharacterBase::GetHitReactDirection"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDAttributeSetBase.cpp · GetHitResult()->Location", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L142"}, {"label": "GDCharacterBase.cpp · AGDCharacterBase::GetHitReactDirection", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L73"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-047", "gas-scenario-049", "gas-9"]
interviewScenario: "伤害数值正确，移动射手和旋转目标却始终得到正面动画。该查世界空间方向，还是先查传给 GE 的命中结果？"
---

## 知识点

命中位置可用于在目标局部坐标中划分前后左右。未携带命中结果时，项目会选一个确定的默认方向。

## 参考回答

先检查已应用的 Spec 的 EffectContext 是否含 FHitResult。没有时属性集直接用正面标签；有时传入的是 HitResult.Location。GetHitReactDirection 以角色位置为原点，计算在角色右向和前向上的有符号投影，比绝对值确定主轴，再由符号选方向。把世界位置和两项投影画出来，以目标右侧、身后和正中心各测一次。输入落在角色中心时两项都为零，同样得到正面，日志上应和缺少命中结果区分。

## 追问

当球形扫掠的 Location 与 ImpactPoint 不一致，你会用什么样的可视化测试选择动画分区所需的点？
