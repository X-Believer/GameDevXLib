---
title: "死亡通知已经广播，监听者为什么还看见技能活动或缺少 Dead 标签？"
subtitle: "同步委托反映的是广播点当时的状态。"
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation AGDPlayerState::HealthChanged"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDCharacterBase.cpp · OnCharacterDied.Broadcast(this)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L240"}, {"label": "GDCharacterBase.cpp · AbilitySystemComponent->AddLooseGameplayTag(DeadTag)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L250"}, {"label": "GDPlayerState.cpp · AGDPlayerState::HealthChanged", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L151"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-069", "gas-scenario-071", "gas-11"]
interviewScenario: "新增一个 OnCharacterDied 监听器，在回调内部读取 ASC，偶尔仍看到原先的状态。是否应该给监听器加一帧延迟？"
---

## 知识点

同步委托反映的是广播点当时的状态。生命归零、停用碰撞和完整清理属于不同的可观察时刻。

## 参考回答

Die 先尝试移除角色授予的技能，再关胶囊碰撞、清速度，随后广播 OnCharacterDied。取消所有活动技能、移除带清理标签的效果和添加 loose Dead 标签在广播之后。先给广播前后各记一次状态，另记监听者究竟需要知道哪一层。若它依赖清理完成，建议新增或调整明确的完成时机，并回归现有监听者。任意延迟一帧会掩盖事件契约。

## 追问

若某监听器在回调内触发新的能力请求，应该把重入防护放在哪个边界？
