---
title: "主机玩家被眩晕时，循环音效听起来叠了两层"
subtitle: "持续 Cue 会经历激活、持续、移除等阶段。"
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation EGameplayEffectReplicationMode::Mixed events will still only fire once"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "DefaultGameplayTags.ini · GameplayCue.Shared.Stun", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Config/DefaultGameplayTags.ini#L39"}, {"label": "GDPlayerState.cpp · EGameplayEffectReplicationMode::Mixed", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L20"}, {"label": "README.md · WhileActive` events will still only fire once", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L2320"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-056", "gas-scenario-058", "gas-11"]
interviewScenario: "同一个效果只施加一次，监听主机听到双层声音，远程客户机只有一层。如何判断重复的是 GE、Cue 回调还是声音实例？"
---

## 知识点

持续 Cue 会经历激活、持续、移除等阶段。监听主机同时承担服务器和本地玩家职责。回调次数与实际正在播放的组件数要分别记录。

## 参考回答

README 把眩晕列为 Actor Cue，也描述了非 Full 模式下监听主机可能两次收到 Add/Remove 的路径。给同一目标记录活动 GE 句柄、标签计数、Cue 事件、声音组件标识和角色。若只有一个 GE 而启动了两份声音，建议让持续播放的初始化可重复调用，移除时只释放自己持有的组件。另在专服客户机和连续两轮眩晕上复测。

## 追问

如何防止第一次移除后的旧组件把第二次眩晕的声源一起关掉？
