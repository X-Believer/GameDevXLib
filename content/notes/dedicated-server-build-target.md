---
title: "为什么同一个 GameMode 在编辑器里能跑，部署到 GameLift 却没连上？"
subtitle: "顺着 UBT 构建目标、插件编译定义和 BeginPlay 的条件分支检查。"
kind: "课程对读"
group: "Dedicated Servers · 构建目标"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "UnrealBuildTool TargetType Server WITH_GAMELIFT 专用服务器 构建变体"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"Server Target 选择游戏模块","url":"https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplateServer.Target.cs#L6-L14"},{"label":"普通 Game Target 使用相同模块","url":"https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate.Target.cs#L6-L14"},{"label":"随仓 SDK 的目标判定","url":"https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Plugins/GameLiftPlugin/Source/GameLiftServer/Source/GameLiftServerSDK/GameLiftServerSDK.Build.cs#L32-L65"},{"label":"GameMode 里的编译边界","url":"https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L13-L19"},{"label":"Stephen Ulibarri · 课程公开目录","url":"https://www.udemy.com/course/unreal-engine-5-dedicated-servers-with-aws-and-gamelift/"}]
---

在本地编辑器里开局顺畅，匹配规则也能正常运转，但一旦把同一份 GameMode 部署到 GameLift，控制台却迟迟等不到进程就绪的信号。遇到这种反差，与其先怀疑匹配逻辑或反复调整托管参数，不如先弄清楚眼下这份可执行文件究竟是由哪个 Target 构建出来的。哪怕两个 Target 共用同一份 GameMode 源码，预处理阶段走过的 `BeginPlay` 分支也可能完全不同。

<span id="为什么只看模块名不够" aria-hidden="true"></span>
## 构建目标与宏开关决定了代码是否进包

只看模块名往往看不出端倪。个人工程里的 Game Target 和 Server Target 都会把 `FPSTemplate` 放进模块列表，真正把两者区分开来的是 `TargetType`。随仓附带的 SDK 规则会先检查对应的平台目录，再结合当前构建目标做判断：只有当 SDK 目录存在且目标类型为 Server 时，才会把 `WITH_GAMELIFT` 设为启用状态；换成普通目标，或者缺少对应的 SDK 目录，这个宏都会被置零。GameMode 里的 `BeginPlay` 只有在 `WITH_GAMELIFT` 启用时才会调用 GameLift 初始化入口。[Server Target 选择游戏模块](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplateServer.Target.cs#L6-L14) [普通 Game Target 使用相同模块](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate.Target.cs#L6-L14) [随仓 SDK 的目标判定](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Plugins/GameLiftPlugin/Source/GameLiftServer/Source/GameLiftServerSDK/GameLiftServerSDK.Build.cs#L32-L65) [GameMode 里的编译边界](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L13-L19)

换句话说，“插件在工程里”、“模块能顺利编译”、“世界已经进入 `BeginPlay`”这三件事各自证明的只是局部事实，不能互相替代。如果在启动日志里连初始化开头的痕迹都找不到，优先核对构建目标和 SDK 目录往往比改托管配置更直接——当初始化代码根本没有编进当前产物时，再怎么折腾远端托管设置也不会改变运行结果。

<span id="制作一张可复用的验证表" aria-hidden="true"></span>
## 把构建排查与远端托管拆开验证

排查时不妨为 Game、Editor、Server 这三类目标分别记下四项信息：实际产出的可执行文件、对应的目标类型、平台 SDK 路径是否存在，以及能否走到 GameLift 初始化。把这层本地构建检查与远端托管状态分开来看，能更快定位卡点究竟出在产物本身还是部署环境。需要说明的是，本文讨论的范围集中在个人项目完成 GameLift 集成的固定提交上；课程里更靠后的云端服务内容，还需要各自对应的实现与证据。

<span id="对读位置" aria-hidden="true"></span>
## 课程时间点与源码对照位置

如果想对照课程视频与源码回看细节，可以参考以下定位：课程字幕中第 02 章第 007 节 `03:41` 处讲到服务器 Target，第 04 章第 001 节 `07:32` 处讲到服务端条件编译；相关源码对应 Shuyang Xing 的个人学习提交 `79b3193`。
