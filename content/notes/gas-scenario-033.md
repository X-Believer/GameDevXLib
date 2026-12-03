---
title: "刚松开瞄准便开火，为什么应该播腰射动画？"
subtitle: "动画选择取决于当前有效状态，标签的层级匹配与预测撤销阶段都可能影响表面上的真假。"
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation FireIronsightsMontage"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDGA_FireGun.cpp · FireIronsightsMontage", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L37"}, {"label": "GDGA_FireGun.cpp · State.AimDownSights.Removal", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L35"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-032", "gas-scenario-034", "gas-9"]
interviewScenario: "同一帧看到 State.AimDownSights 与它的 Removal 子标签。只检查前者会有什么表现？"
---

## 知识点

动画选择取决于当前有效状态，标签的层级匹配与预测撤销阶段都可能影响表面上的真假。

## 参考回答

开火默认选 FireHipMontage，只有拥有 ADS 并且不匹配 State.AimDownSights.Removal 才改用 FireIronsightsMontage。记录进入分支时两个查询的结果及选中的资产，不要只看按钮是否按住。保持 ADS、正在移除、完全退出各开一次，重点核对移除期间没有短暂切回举枪动画。

## 追问

若标签判断一致而远端仍看到错姿势，下一条应对照哪一端选的蒙太奇资产？
