---
title: "Dedicated Server｜UE5 专服与 AWS GameLift"
subtitle: "从 UE Server Target 追到 GameLift Anywhere 的进程注册，区分启动、可接单和会话激活。"
kind: "项目索引"
group: "作品集"
status: "仓库索引"
categories: ["portfolio","engine","source"]
sourceAuthors: ["Shuyang Xing","Stephen Ulibarri"]
keywords: ["Learning_DedicateServer","UE5","C++","Dedicated Server","Unreal Build Tool","AWS","GameLift Servers","进程生命周期","端口"]
sources: [{"label":"Learning_DedicateServer","url":"https://github.com/X-Believer/Learning_DedicateServer"},{"label":"专用服务器构建目标","url":"https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplateServer.Target.cs#L6-L14"},{"label":"GameLift 进程、会话与端口","url":"https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L86-L119"}]
related: ["shuyang-projects","dedicated-server-build-target","dedicated-process-and-session","dedicated-health-termination"]
---

专服进程启动后，客户端什么时候能进入一局？这个 UE5 学习仓库给 FPS 模板增加了 Server Target，并接到 AWS GameLift Servers 的进程和会话回调。仓库用本机引擎 GUID 关联工程，复现时要按自己的源码引擎环境匹配构建。

## 服务端什么时候可以接单

服务器目标用 `TargetType.Server` 明确产物类型。Game Mode 以参数化的 `InitSDK` 初始化 GameLift Anywhere，登记端口、日志路径和回调，再调用 `ProcessReady`。收到启动会话通知时，回调调用 `ActivateGameSession`，终止通知走 `ProcessEnding`。当前健康回调返回固定值，这一点适合在面试中说明怎样把「进程仍在跑」扩展成能反映依赖就绪与接局能力的健康信号。

## 简历表述

- 为 UE5 FPS 学习工程配置专用服务器构建目标，集成 AWS GameLift Servers SDK 的进程就绪、会话激活和退出回调。
- 追踪命令行端口、对外登记与日志配置。可结合源码描述部署和排错步骤，验证范围为项目源码与构建配置。
