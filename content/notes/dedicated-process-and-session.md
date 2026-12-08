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

想象一下玩家正盯着匹配界面里的“正在连接对局”，而后台的专用服务器其实已经跑起来了。很多团队喜欢在启动尾声打出一句笼统的“服务端启动成功”，可这句话并没有回答一个关键问题：这台机器只是准备好接单了，还是已经把眼前这一局收拾妥当？

在专用服务器部署里，宿主机首先拉起游戏进程。此时进程可以登记监听端口与日志路径，并准备接收托管平台的调度消息，但玩家等待的往往是某个具体对局的接入结果。只要在日志里把“进程标识”和“会话标识”分开记录，就能从时间线上看出系统目前还在挑选宿主，还是宿主已经承接了这局游戏。

<span id="读出两次不同的承诺" aria-hidden="true"></span>
## 拆分宿主就绪与对局可接入

从托管平台的工作顺序来看，平台必须先找到一台能够承接分配的服务器进程，随后才会让该进程准备某一局特定的游戏。如果把“进程可用”和“会话可接玩家”混为一谈，排查排队或卡在进房界面时就很容易看错环节。AWS 的生命周期文档同样把进程可承接会话与游戏会话可接收玩家分开描述。[AWS · 游戏进程与托管服务的交互](https://docs.aws.amazon.com/gameliftservers/latest/developerguide/gamelift-sdk-interactions.html)

在一个个人学习提交中，实现方式是先初始化 SDK，绑定 `OnStartGameSession` 等回调，把端口和日志路径登记到进程参数后调用 `ProcessReady`。等到托管平台分配具体会话时，已登记的回调才会被触发；代码读取该局 ID 并记录后，随即调用 `ActivateGameSession`。 [连接 SDK 与处理会话分配](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L72-L94) · [向服务登记端口、日志与就绪](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L110-L119)

不过，这个样例会在分配回调里立刻执行激活。如果一款业务游戏在开局前必须先装载地图、完成规则初始化或等待房主资料，就应当明确哪一步完成之后才算具备激活条件。该个人提交既没有展示这些前置准备，也没有在这里依据 SDK 调用的返回结果分别发布状态；仅靠“准备调用”一类的日志，只能说明代码打算发起请求，无法确认托管平台已经接收。

<span id="调试时沿一局的身份向前追" aria-hidden="true"></span>
<span id="对读位置" aria-hidden="true"></span>
## 用时间线与定位线索排查等待

假设某次测试还会加载一张地图，可以在会话分配回调触发时，以及应用层地图初始化完成时各记下一条日志。判断玩家为何仍在等待时，需要结合那次激活发生在地图准备之前还是之后，同时查看托管服务对激活的确认结果。样例回调标出了收到分配的位置，但实际游戏仍需自行界定对局何时真正准备好迎客。

更稳妥的做法是为进程的四个关键节点分别打上时间戳：进程启动、宣布就绪、收到分配、完成激活。其中只有“收到分配”与“完成激活”这两步需要关联同一个游戏会话 ID。当分配回调迟迟没有出现时，可以优先排查该进程是否被托管平台视作可选宿主；如果已经收到分配但玩家仍在等待，则重点检查当局准备流程以及激活调用的结果。

若要对照课程与源码核对这些步骤，课程字幕中第 04 章第 003 节 13:29 对应分配回调，第 007 节 03:41 对应进程就绪，相关源码位置固定在 Shuyang Xing 的个人学习提交 `79b3193`。
