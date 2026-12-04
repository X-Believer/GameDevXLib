---
title: "第二个眩晕来源加入时，为什么没有第二次取消广播？"
subtitle: "标签存在与否适合表达动作能否启动。"
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation EGameplayTagEventType::NewOrRemoved AGDPlayerState::StunTagChanged"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDPlayerState.cpp · EGameplayTagEventType::NewOrRemoved", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L165"}, {"label": "GDPlayerState.cpp · AGDPlayerState::StunTagChanged", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L165"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-012", "gas-scenario-014", "gas-1"]
interviewScenario: "英雄已经被眩晕。另一名敌人再施加一份独立的 Gameplay Effect，也授予同一个眩晕标签。头顶图标仍亮着，取消回调只在第一次出现。怎样让美术听到每次施加？"
---

## 知识点

Gameplay Tag 的计数可以来自多个来源。逻辑上“这名英雄是否眩晕”只关心从无到有、从有到无。对每次命中播放表现时，则要逐个识别效果来源。

## 参考回答

PlayerState 注册的是 NewOrRemoved，计数变为正值时 StunTagChanged 发起取消。第二份效果让计数从 1 变 2，标签仍然存在，这种订阅会跨过该次变化。若表现应响应每个来源，选效果施加的通知或监听所有计数变化。若同一效果的堆栈变化也要区分，就查看活动效果句柄及其堆栈事件。

依次施加两份独立效果、再分别移除，记录 0→1→2→1→0，比较每次标签计数、回调和表现播放次数。最后一个来源消失才解除眩晕状态。

[项目源码节选，注释为本站补写](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L165-L165)。

```cpp
// NewOrRemoved 只通知从无到有或从有到无，不给出每次计数增加。
AbilitySystemComponent->RegisterGameplayTagEvent(FGameplayTag::RequestGameplayTag(FName("State.Debuff.Stun")), EGameplayTagEventType::NewOrRemoved).AddUObject(this, &AGDPlayerState::StunTagChanged);
```

## 追问

对一个 GE 增加堆栈和增加另一份独立 GE，你希望 UI 上分别显示哪种数量？
