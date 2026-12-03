---
title: "大量暴击时帧率下降，怎么证明瓶颈是伤害飘字？"
subtitle: "游戏规则和瞬时表现有不同的成本。"
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation ShowDamageNumber_Implementation"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDPlayerController.cpp · ShowDamageNumber_Implementation", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerController.cpp#L64"}, {"label": "GDPlayerController.cpp · DamageText->RegisterComponent()", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerController.cpp#L69"}, {"label": "Epic Games · Creating Widgets", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-widgets-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-097", "gas-scenario-099", "gas-7"]
interviewScenario: "同屏命中多个小兵，打开伤害数字后客户端卡顿。服务器结算很稳定。你会怎样设计性能对照并提出优化？"
---

## 知识点

游戏规则和瞬时表现有不同的成本。组件创建、注册、附着和 UMG 绘制都可能出现在这条客户端路径，不能靠网络延迟推断哪项最贵。

## 参考回答

ShowDamageNumber_Implementation 每次 NewObject、RegisterComponent、AttachToComponent 并 SetDamageText。保持相同命中序列，只开关飘字对比 Insights 线程时间及每秒组件数，把开销分到注册和绘制。若分配占主导，考虑有限池、预热或同一目标短窗合并，归还时清动画、文本和目标引用。死亡或目标被销毁也要能安全归还。

## 追问

如果合并多次命中，怎样保持暴击反馈和真实扣血总量可读？
