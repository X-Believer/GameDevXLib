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

当专用服务器（Dedicated Server）进程在云端或本地拉起后，客户端并不是立刻就能连进战局。在进程存活与正式接受玩家匹配之间，还横亘着一套生命周期通知机制。这个 UE5 学习仓库在默认 FPS 模板的基础上新增了 Server Target，并将服务端启动与会话流转接入了 AWS GameLift Servers 的进程及会话回调。需要注意，工程描述文件通过本机源码版引擎的 GUID 进行关联，如果需要在本地复现构建，必须先将其调整为匹配你当前机器源码引擎环境的版本标识。

<span id="服务端什么时候可以接单" aria-hidden="true"></span>

## 服务端从启动到接单的生命周期链路

为了明确打包产物形态，工程在构建目标文件中通过 `TargetType.Server` 声明了专用服务器类型。当服务器进程进入游戏逻辑层时，Game Mode 会调用参数化的 `InitSDK` 来初始化 GameLift Anywhere 环境，随后向服务侧登记监听端口、日志文件路径以及各项生命周期回调，最后通过调用 `ProcessReady` 正式宣告进程准备就绪。

一旦调度器下发启动会话通知，对应的回调便会触发 `ActivateGameSession` 以开启对局；当进程收到退出或回收指令时，终止回调则会调用 `ProcessEnding` 完成收尾。从项目源码可以看到，当前的健康检查回调返回的是一个固定常量。在技术面试中，这个实现很适合作为切入点，用来进一步阐述如何把单纯代表「进程仍在运行」的存活心跳，演进为能够真实反映下游依赖就绪状态与实际接局能力的健康信号。

<span id="简历表述" aria-hidden="true"></span>

## 工程复盘与简历表述参考

结合该仓库的源码与构建配置（本笔记的验证范围仅限于项目源码与构建设置本身），可以将这段实践提炼为以下简历要点：

- 为 UE5 FPS 学习工程配置专用服务器构建目标，集成 AWS GameLift Servers SDK 的进程就绪、会话激活和退出回调。
- 追踪命令行端口、对外登记与日志配置，能够结合源码链路清晰描述服务端部署与排错步骤。
