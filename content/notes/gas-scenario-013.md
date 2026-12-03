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
interviewScenario: "给同一英雄施加两个独立授予同一眩晕标签的效果，依次移除。设计师期望标签计数每变化一次就触发一段特效。当前取消代码适合直接驱动它吗？"
---

## 知识点

标签存在与否适合表达动作能否启动。计数变化、单份 GE 的生命周期和同一 GE 的堆栈变化则是不同的观测量。

## 参考回答

在 PlayerState 的 BeginPlay 核对注册类型 NewOrRemoved，再看 StunTagChanged 只有 NewCount > 0 才发出取消请求。用两份独立 GE 记录 0→1→2→1→0；依此注册方式关注首个来源出现及最后来源消失，不能据它计算每次叠加。若需求是逐来源表现，应监听相应效果或计数事件，并保留最后一个来源消失的判定。

[项目源码节选，注释为本站补写](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L165-L165)。

```cpp
// NewOrRemoved 只通知从无到有或从有到无，不给出每次计数增加。
AbilitySystemComponent->RegisterGameplayTagEvent(FGameplayTag::RequestGameplayTag(FName("State.Debuff.Stun")), EGameplayTagEventType::NewOrRemoved).AddUObject(this, &AGDPlayerState::StunTagChanged);
```

## 追问

对一个 GE 增加堆栈和增加另一份独立 GE，你希望 UI 上分别显示哪种数量？
