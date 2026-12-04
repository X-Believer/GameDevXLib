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

沿服务端的 `HeroDied`，玩家先切到观察者，服务器再用 `RespawnDelay` 安排重生。默认给玩家控制器传的是「5 秒」。等消息到了客户端，即使本地 HUD 已经建好并从 5 开始减，服务器的计时也已经走了一段。再看 `SetRespawnCountdown_Implementation`，若当时 HUD 尚未创建，显示还可能错过第一次通知。

+记录服务器启动、客户端收件、服务器重生三个时刻。把服务器的目标结束时刻给 UI，让本地根据同步后的服务器时间算剩余，晚创建的 HUD 也从这个时刻重建显示。

## 追问

如果服务器中途调整重生时刻，界面应该如何作废已显示的旧目标？
