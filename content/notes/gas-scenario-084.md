---
title: "血条闪两次，是旧值新值接反了还是服务器校正？"
subtitle: "本地显示的连续两次变更可能来自两个有效来源。"
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AttributeChanged"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "AsyncTaskAttributeChanged.cpp · AttributeChanged", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskAttributeChanged.cpp#L4"}, {"label": "Epic Games · Creating Widgets", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-widgets-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-083", "gas-scenario-085", "gas-7"]
interviewScenario: "一次带预测的本地消耗后，客户端资源先从 60 降到 40，随后回到 60。有人改 UI 插值压住闪烁，你会先核对什么？"
---

## 知识点

本地显示的连续两次变更可能来自两个有效来源。异步代理提供旧值和新值，但没有附带可用作通用网络因果标识的预测上下文。

## 参考回答

AttributeChanged 广播 Data.NewValue、Data.OldValue 和 Attribute。先核对蓝图接线和两个时间点，再在能力、服务器属性与客户端监听端关联同次输入。若服务器拒绝，40 到 60 可以是预期回滚，界面应能表达暂定状态并回到权威值。用一次服务端接受和一次拒绝验证，平滑动画不可吞掉后续真实消耗。

## 追问

怎样让无网络权威的 UI 知道某次变化只是暂定？
