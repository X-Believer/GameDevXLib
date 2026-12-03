---
title: "进菜单前已经有两层护甲，为什么打开菜单显示 0？"
subtitle: "新增效果、当前状态和堆叠变化是三类信息。"
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation ListenForGameplayEffectStackChange"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "AsyncTaskEffectStackChanged.cpp · ListenForGameplayEffectStackChange", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskEffectStackChanged.cpp#L6"}, {"label": "Epic Games · Creating Widgets", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-widgets-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-084", "gas-scenario-086", "gas-7"]
interviewScenario: "玩家进入暂停菜单前已获得两层护甲，菜单只注册一次堆叠监听，却直到再叠一层才显示数字。你怎样补上当前状态？"
---

## 知识点

新增效果、当前状态和堆叠变化是三类信息。只订阅未来事件，既拿不到历史状态，也可能没绑定已存在 Handle 的后续堆叠事件。

## 参考回答

示例工厂仅绑定新增和移除效果回调，新增回调才绑定当前 Handle 的层数变化。菜单建立时查询相关活动效果和当前层数，对现有 Handle 也注册监听，再合并绑定窗口里到达的事件。用进入前两层、进入后第三层和移除全部三步核对。

## 追问

如果护甲效果允许不同施法者各有一份，界面把哪几份层数算在一起？
