---
title: "冷却开始回调收到负一，为什么此时还不能点亮按钮？"
subtitle: "事件的种类也携带语义。"
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UAsyncTaskCooldownChanged::OnActiveGameplayEffectAddedCallback UAsyncTaskCooldownChanged::CooldownTagChanged"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "AsyncTaskCooldownChanged.cpp · UAsyncTaskCooldownChanged::OnActiveGameplayEffectAddedCallback", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskCooldownChanged.cpp#L19"}, {"label": "AsyncTaskCooldownChanged.cpp · UAsyncTaskCooldownChanged::CooldownTagChanged", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskCooldownChanged.cpp#L26"}, {"label": "README.md · concepts-ge-cooldown-listen", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L70"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-015", "gas-scenario-017", "gas-1"]
interviewScenario: "把冷却 UI 改为只看秒数，遇到 -1 就当作冷却结束。开启 UseServerCooldown 后，拥有者按键瞬间图标变亮，稍后服务器的数据才使图标变暗。读错了哪一种通知？"
---

## 知识点

事件的种类也携带语义。同一个负数可以是尚未收到权威时长的占位值，也可以出现在结束事件里。单个浮点数不足以描述状态。

## 参考回答

在客户端分开记录 OnCooldownBegin 与 OnCooldownEnd。节点在使用服务器时长且发现本地预测效果时，会通过 Begin 广播两个 -1，让界面先显示待确认；校正效果到达后，另一个 Begin 分支给出实际时长。End 来自所监听标签计数归零，也带两个 -1。根据事件类型和等待状态更新 UI，分别验证预测开始、权威起表及最后的标签移除。

## 追问

如果普通玩家看到的是观察者副本，还需要先确认该副本能否收到活动 GE 详情吗？
