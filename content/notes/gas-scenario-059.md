---
title: "把特效蓝图整理到新目录后，冲刺有速度却没有粒子"
subtitle: "GameplayTag 注册与 CueNotify 资产发现分别配置。"
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation GameplayCueNotifyPaths UGDCharacterMovementComponent::GetMaxSpeed GameplayCueManager"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "DefaultGame.ini · GameplayCueNotifyPaths", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Config/DefaultGame.ini#L7"}, {"label": "DefaultGameplayTags.ini · GameplayCue.Hero.Sprint", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Config/DefaultGameplayTags.ini#L38"}, {"label": "GDCharacterMovementComponent.cpp · UGDCharacterMovementComponent::GetMaxSpeed", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp#L15"}, {"label": "README.md · GameplayCueManager", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L2305"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-058", "gas-scenario-060", "gas-11"]
interviewScenario: "一次内容迁移后，玩家可以冲刺、结束冲刺也正常，只有特效消失。你会先查技能执行还是 Cue 发现过程？"
---

## 知识点

GameplayTag 注册与 CueNotify 资产发现分别配置。移动已工作的蓝图可以保留标签，也可以让它脱离扫描范围。

## 参考回答

先确认动作与 Sprint Cue 的实际标签，再检查 DefaultGame.ini 中 GameplayCueNotifyPaths 指向 /Game/GASDocumentation/Characters。比较移动前后的资产虚拟目录，确认重启后的 Cue 映射及打包产物。建议先在原扫描范围恢复一个 Cue 做对照，再决定扩大路径还是移动资产，保留同标签只有预期处理者的检查。

## 追问

如果编辑器已打开过资产时正常，干净启动的包里还要查哪两项？
