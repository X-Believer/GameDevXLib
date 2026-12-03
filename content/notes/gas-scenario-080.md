---
title: "最大生命翻倍，为什么数值对了而进度条仍停在旧位置？"
subtitle: "进度条是由两个输入共同决定的派生值。"
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation MaxHealthChanged"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDPlayerState.cpp · MaxHealthChanged", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L152"}, {"label": "Epic Games · Creating Widgets", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-widgets-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-079", "gas-scenario-081", "gas-7"]
interviewScenario: "最大生命从 100 提升到 200，当前生命的最终实际值仍是 50。文字正确显示 50/200，但主 HUD 显示半格。你会在哪两条路径查？"
---

## 知识点

进度条是由两个输入共同决定的派生值。即便只变了分母，也应使 UI 重新计算。世界内状态条和主 HUD 是不同的消费者。

## 参考回答

MaxHealthChanged 给头顶条直接算 GetHealth / MaxHealth，对主 HUD 只调用 SetMaxHealth。CreateHUD 首次手动写过百分比，后续由实际 UMG 实现如何维护决定。给两端 setter 加临时日志，确认最大值已到达，再让主 HUD 在任一输入更新后用最新快照重算比例。把 50/100 改成 50/200 的最终断言写成 0.25。

## 追问

如何在两项属性跨两个更新到达时避免显示短暂的假满血？
