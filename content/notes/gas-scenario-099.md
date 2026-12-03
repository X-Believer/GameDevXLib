---
title: "最大体力变了，为什么主 HUD 的旧百分比没被更新？"
subtitle: "相同属性族的当前值、上限和恢复速率可走不同回调。"
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation StaminaChanged MaxStaminaChanged"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDPlayerState.cpp · StaminaChanged", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L157"}, {"label": "GDPlayerState.cpp · MaxStaminaChanged", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L158"}, {"label": "Epic Games · Creating Widgets", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-widgets-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-098", "gas-scenario-100", "gas-7"]
interviewScenario: "耐力消耗时进度条会更新，升级只增大最大体力时比值没变。项目中的委托分工如何决定排查顺序？"
---

## 知识点

相同属性族的当前值、上限和恢复速率可走不同回调。派生 UI 必须在任一输入变化时更新，并使用同一来源的一组值。

## 参考回答

BeginPlay 同时绑定体力和最大体力变化。StaminaChanged 明确把主 HUD 更新交给蓝图，MaxStaminaChanged 只调用 SetMaxStamina。先在两个 setter 和 UMG 异步绑定点记录收到的值，确认上限更新后是否执行了同一重算路径。把当前 25、上限 50→100 写成 0.5→0.25 的对照测试。

## 追问

若蓝图订阅多个属性，如何把相邻更新合并成一帧内只重算一次？
