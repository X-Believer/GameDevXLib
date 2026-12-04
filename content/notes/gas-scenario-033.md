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
interviewScenario: "英雄先按住瞄准，再松开瞄准并立刻开火。这个瞬间 ASC 同时能查询到 State.AimDownSights 与 State.AimDownSights.Removal。样例最终该选哪段动作，怎么证明？"
---

## 知识点

机瞄与腰射是两个动作资源。技能根据 ASC 上的标签选择。HasMatchingGameplayTag 会考虑层级，只查瞄准的父标签时，查询结果无法区分正在瞄准和带有移除子标签的状态。

## 参考回答

FireGun 先把 FireHipMontage 当作默认。只有瞄准标签匹配且 State.AimDownSights.Removal 不匹配，才改用 FireIronsightsMontage。题目里的两项查询都是真，因此继续使用腰射。

在选动画的那一行记录两个匹配结果和最终资产名。分别测站稳机瞄、松开后移除仍在、完全退出三种时机。这样能判断错的是标签读取、资产配置，还是只看输入按键推断出了错误的状态。

## 追问

若标签判断一致而远端仍看到错姿势，下一条应对照哪一端选的蒙太奇资产？
