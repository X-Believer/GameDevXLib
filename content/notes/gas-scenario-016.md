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
interviewScenario: "开启 UseServerCooldown 后，界面刚按键就收到两个 -1，于是点亮按钮。下一次收到服务器时长，又让按钮变暗。该怎样判断第一次通知是冷却结束还是等待确认？"
---

## 知识点

冷却回调同时给出事件类型、剩余时间和持续时长。样例在多个事件里使用负数占位。只看其中一个浮点数，会把开始、待确认和结束混在一起。

## 参考回答

检查 OnCooldownBegin 和 OnCooldownEnd 的来源。要求服务器时长且客户端先放了预测效果时，Begin 用两个 -1 报告倒计时待确认。收到权威效果后，Begin 另一个分支给实际时长。End 则来自所监听标签计数归零。UI 可在待确认时继续禁用按钮，收到权威数据再显示时间，并以 End 处理解除。

在有延迟的拥有客户端记录事件名、标签和两个数值，找出待确认的 Begin、带时间的 Begin 与 End。测试开始时暂时无秒数以及移除标签这两种看起来相同的 -1。

## 追问

如果普通玩家看到的是观察者副本，还需要先确认该副本能否收到活动 GE 详情吗？
