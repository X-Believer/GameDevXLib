---
title: "资源条肉眼正常，如何证明没有走回每帧轮询？"
subtitle: "事件驱动的 UI 应把成本与状态变化联系起来。"
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation GetGameplayAttributeValueChangeDelegate AttributeChanged"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDPlayerState.cpp · GetGameplayAttributeValueChangeDelegate", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L151"}, {"label": "AsyncTaskAttributeChanged.cpp · AttributeChanged", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskAttributeChanged.cpp#L4"}, {"label": "Epic Games · Creating Widgets", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-widgets-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-099", "gas-7"]
interviewScenario: "团队把 HUD 改成委托驱动。另一个蓝图仍可能在 Tick 里读所有数值，运行肉眼看不出差异。用什么证据完成验收？"
---

玩家站着不动，资源条已经播完动画。此时屏幕上的值应当保持稳定。要知道 HUD 底层有没有继续读取属性，需要把这段静止时间与随后发生的损血、回蓝做成两组可重复的输入，再数界面收到的更新。

玩家站着不动，资源条已经播完动画。此时屏幕上的值应当保持稳定。要知道 HUD 底层有没有继续读取属性，需要把这段静止时间与随后发生的损血、回蓝做成两组可重复的输入，再数界面收到的更新。

## 知识点

事件驱动的 UI 应把成本与状态变化联系起来。静止与突发序列是两个不同负载模型。C++ 的注册调用只能证明存在事件入口。

## 参考回答

依次记录首次快照、各属性监听、UMG Tick、setter 与 widget 重建次数。用一段资源静止的闲置期和一段固定频率的损血、回蓝序列，比较事件计数和 Insights 的 UI 时间。示例的 BeginPlay 用 ASC 属性委托注册，主 HUD 的体力等由蓝图异步节点接管；应同时检查蓝图未保留双写。如果出于视觉需求平滑，可只在过渡期间更新显示。

## 追问

接入大量 AI 头顶条时，怎样把不可见目标的界面开销与属性复制问题区分开？
