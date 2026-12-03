---
title: "旁观者看见眩晕，却读不到造成眩晕的效果剩余时间"
subtitle: "活动 GE 明细、复制的标签与 Cue、属性复制是不同的数据通道。"
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation EGameplayEffectReplicationMode::Mixed EGameplayEffectReplicationMode::Minimal are replicated by their"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDPlayerState.cpp · EGameplayEffectReplicationMode::Mixed", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L20"}, {"label": "GDMinionCharacter.cpp · EGameplayEffectReplicationMode::Minimal", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Minions/GDMinionCharacter.cpp#L19"}, {"label": "README.md · Attributes` are replicated by their", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L309"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-054", "gas-scenario-056", "gas-11"]
interviewScenario: "两位客户端检查同一个英雄，拥有者能列出活动 GE，旁观者只能看见眩晕表现。换成 AI 小兵后，效果列表又不同。怎样判断这是设计还是断线？"
---

## 知识点

活动 GE 明细、复制的标签与 Cue、属性复制是不同的数据通道。接收者与该 Actor 的所有权关系决定可见范围。

## 参考回答

项目给英雄 PlayerState ASC 设 Mixed，小兵 ASC 设 Minimal。先从服务器确认定时 GE 有效，再分别在拥有端和观察端记录活动句柄、Stun 标签和表现。不要用观察端的空句柄表推算持续时间。如果设计要求所有人看精确倒计时，建议明确同步服务器结束时刻并为延长、提前驱散和晚加入设计更新。

![拥有端能读取更多活动效果信息，观察者能看到共享状态。](/labs/gas-scenarios/replication-visibility.svg)

[项目源码节选，注释为本站补写](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L19-L21)。

```cpp
// Mixed 模式下，远端可以有状态标签，但未必收到活动 GE 的细节。
// we won't be told about it by the Server. Attributes, GameplayTags, and GameplayCues will still replicate to us.
AbilitySystemComponent->SetReplicationMode(EGameplayEffectReplicationMode::Mixed);
```

## 追问

如果表现仍在但拥有端也读不到 GE，原先的解释还够吗？
