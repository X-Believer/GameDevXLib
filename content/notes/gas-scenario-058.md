---
title: "中途加入时，目标仍被控制但身上没有眩晕环"
subtitle: "首次生效是一段历史事件，仍然生效是当前状态。"
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation MinimalReplicationGameplayCues AGDMinionCharacter::StunTagChanged"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "DefaultGameplayTags.ini · GameplayCue.Shared.Stun", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Config/DefaultGameplayTags.ini#L39"}, {"label": "README.md · MinimalReplicationGameplayCues", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L2515"}, {"label": "GDMinionCharacter.cpp · AGDMinionCharacter::StunTagChanged", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Minions/GDMinionCharacter.cpp#L81"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-057", "gas-scenario-059", "gas-11"]
interviewScenario: "在持续眩晕施加后加入一个客户端，角色依然无法正常行动，新客户端却没有看到循环特效。应如何划分瞬时与持续表现？"
---

## 知识点

首次生效是一段历史事件，仍然生效是当前状态。后来进入观察范围的客户端需要能从当前状态重建循环。

## 参考回答

按 README 的 Actor Cue 生命周期，检查 OnActive 是否只负责起始闪光，再查 WhileActive 能否独立建立循环以及 OnRemove 能否清除。记录新客户机何时看见 Stun 标签、何时收到持续回调、目标组件何时可用。建议按三种时刻进服测试：刚施加、即将结束和已经结束，最后一种应保持安静。

## 追问

只补播一次初始闪光，为什么仍无法覆盖重新进入相关范围的玩家？
