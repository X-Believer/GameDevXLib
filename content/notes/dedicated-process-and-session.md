---
title: "进程已经 Ready，为什么这一局还不能让玩家加入？"
subtitle: "区分 SDK 已连接、进程可承接分配与单个游戏会话激活这三个里程碑。"
kind: "课程对读"
group: "Dedicated Servers · 进程生命周期"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "GameLift InitSDK ProcessReady OnStartGameSession ActivateGameSession 游戏会话"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"连接 SDK 与处理会话分配","url":"https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L72-L94"},{"label":"向服务登记端口、日志与就绪","url":"https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L110-L119"},{"label":"Stephen Ulibarri · 课程公开目录","url":"https://www.udemy.com/course/unreal-engine-5-dedicated-servers-with-aws-and-gamelift/"},{"label":"AWS · 游戏进程与托管服务的交互","url":"https://docs.aws.amazon.com/gameliftservers/latest/developerguide/gamelift-sdk-interactions.html"}]
---

托管平台要先找到一台可以接单的服务器，再让它准备一局特定的游戏。因此，“这个进程已就绪”与“这一局可接收玩家”发生在不同的时刻。用一条“服务端启动成功”日志概括两步，会让等待界面很难解释。

以部署一个专用服务器实例为例，机器上会先运行游戏进程。它能同时准备好接收托管平台的消息和登记自己的监听信息，但玩家正在等的是某一局的连接结果。把“进程”和“会话”的标识分别记在日志里，就能区分目前还在找宿主，还是宿主已经接办这一局。

## 读出两次不同的承诺

个人实现先初始化 SDK、绑定 OnStartGameSession 等回调，并把端口和日志路径登记到进程参数，然后调用 ProcessReady。服务分配具体会话后才调用已登记的回调，代码读取该局的 ID，记录后调用 ActivateGameSession。AWS 的生命周期文档也把进程可承接会话与游戏会话可接收玩家分开描述。[连接 SDK 与处理会话分配](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L72-L94) [向服务登记端口、日志与就绪](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L110-L119) [AWS · 游戏进程与托管服务的交互](https://docs.aws.amazon.com/gameliftservers/latest/developerguide/gamelift-sdk-interactions.html)

这个样例在分配回调中立刻激活。若一款游戏必须先装载地图、完成规则初始化或等待房主资料，应明确哪一步完成之后才具备激活条件。个人提交没有展示这些额外工作，也没有在此处根据 SDK 调用的返回结果分别发布状态；仅凭“准备调用”的日志无法确认托管平台已接收。

如果测试还会加载一张地图，可以在会话分配回调和应用地图初始化完成处各打一条记录。判断等待原因时，要看那次激活发生在地图准备之前还是之后，以及服务是否确认激活。样例回调给出接到分配的位置，业务游戏需要另外明确准备完成的实际条件。

## 调试时沿一局的身份向前追

为一个进程的启动、宣布就绪、收到分配、完成激活分别记录时间。只有分配之后的两步需要关联同一个游戏会话 ID。没有分配回调时优先查进程是否被视作可选宿主；有分配而玩家仍在等待时，再查当局准备与激活的结果。

## 对读位置

课程字幕定位到第 04 章第 003 节 13:29 的分配回调、第 007 节 03:41 的进程就绪。源码链接固定在 Shuyang Xing 的个人学习提交 79b3193。
