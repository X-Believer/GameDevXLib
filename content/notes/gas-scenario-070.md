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
interviewScenario: "监听 OnCharacterDied 的界面在回调内读取角色状态。此时目标已经失去最后一点生命，碰撞也关闭了，ASC 却可能仍有未取消的技能或尚未加入 Dead 标签。界面若要依赖清理完成，应从什么信号读取？"
---

## 知识点

同步委托的监听逻辑会在广播这一行立即执行。死亡可以有几处先后分明的边界：血量归零、角色从战斗中退出、技能和效果清理结束。先确定监听者需要其中哪一种。

## 参考回答

查看 Die 的执行顺序。服务器先尝试撤销角色发放的技能，关闭胶囊碰撞、清速度，再广播 OnCharacterDied。此时只执行到了广播这一行。CancelAllAbilities、移除带清理标签的效果和加入 loose Dead 标签发生在后面。需要该结果的监听者应使用明确表达清理完成的时机。

用一次死亡记录广播前、进入监听器、取消完成和标签写入的顺序，再检查已有监听者是否只依赖早期通知。添加一帧延迟会把调用移到别的时间，无法明确哪个状态应由事件保证。

## 追问

若某监听器在回调内触发新的能力请求，应该把重入防护放在哪个边界？
