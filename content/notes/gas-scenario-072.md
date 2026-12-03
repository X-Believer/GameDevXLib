---
title: "倒计时还剩半秒，服务器已经让新英雄可以移动"
subtitle: "服务端一次性计时器决定重生。"
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation RespawnDelay void AGDPlayerController::SetRespawnCountdown_Implementation"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GASDocumentationGameMode.cpp · RespawnDelay = 5.0f", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/GASDocumentationGameMode.cpp#L15"}, {"label": "GASDocumentationGameMode.cpp · GetWorldTimerManager().SetTimer", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/GASDocumentationGameMode.cpp#L37"}, {"label": "GDPlayerController.h · void SetRespawnCountdown(", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Public/Player/GDPlayerController.h#L33"}, {"label": "GDPlayerController.cpp · AGDPlayerController::SetRespawnCountdown_Implementation", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerController.cpp#L80"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-071", "gas-scenario-073", "gas-11"]
interviewScenario: "高延迟下，死亡界面还没到零，新 Pawn 已经被占有。请设计无需猜固定延迟的同步方案。"
---

## 知识点

服务端一次性计时器决定重生。把剩余时长发给客户端驱动 UI，会把接收时刻与开始时刻混在一起。

## 参考回答

HeroDied 先生成观察者并切换占有，再设 RespawnDelay 的计时器。默认值为 5 秒，只给玩家控制器发送相同的时长。SetRespawnCountdown_Implementation 还要求 HUD 已存在。建议记录服务器启动、客户端收到、服务端重生三时点。若要求对齐，向 UI 提供服务器结束时刻，让本地用同步的服务器时间算剩余，并在 HUD 后建时重建显示。

## 追问

如果服务器中途调整重生时刻，界面应该如何作废已显示的旧目标？
