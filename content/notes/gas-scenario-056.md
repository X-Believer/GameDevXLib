---
title: "属性偶尔晚半拍，能否只调高英雄的网络更新频率？"
subtitle: "英雄移动属于 Pawn。"
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation NetUpdateFrequency bAlwaysRelevant true UGDAttributeSetBase::GetLifetimeReplicatedProps"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDPlayerState.cpp · NetUpdateFrequency = 100.0f", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L30"}, {"label": "GDCharacterBase.cpp · bAlwaysRelevant = true", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterBase.cpp#L21"}, {"label": "GDAttributeSetBase.cpp · UGDAttributeSetBase::GetLifetimeReplicatedProps", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp#L222"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-055", "gas-scenario-057", "gas-11"]
interviewScenario: "压测时画面中移动很及时，但远端英雄的血条偶尔较晚更新。你会在哪里取样，才知道应该调哪个 Actor？"
---

## 知识点

英雄移动属于 Pawn。本项目的英雄属性集在 PlayerState 一侧。相关性、调度频率、属性通知和 UI 刷新都会影响看到变化的时刻。

## 参考回答

项目已将 PlayerState 的 NetUpdateFrequency 设为 100，角色基类还设置 bAlwaysRelevant。先对同一次伤害标记服务器写 Health、本机收到属性通知、UI 改百分比三个时点。跨机器对齐事件或同步时钟后再算延迟。建议先找最大间隔，再做固定玩家数、固定网络条件的频率 A/B，并同时量带宽。配置值本身不保证每 10 ms 必有一次更新。

## 追问

若属性通知及时，只有头顶条晚更新，改频率会如何影响你的诊断？
