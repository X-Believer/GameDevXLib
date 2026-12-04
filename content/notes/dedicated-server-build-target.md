---
title: "为什么同一个 GameMode 在编辑器里没有连接 GameLift？"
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

设想同一个 GameMode 在编辑器里可以启动一局，部署到 GameLift 的服务器却走另一条初始化路径。先辨认两个运行实例是用哪个目标和构建定义编出来的，再查游戏逻辑。源码在磁盘上相同，参与编译的路径取决于生成哪个目标。

设想同一个 GameMode 在编辑器里可以启动一局，部署到 GameLift 的服务器却走另一条初始化路径。先辨认两个运行实例是用哪个目标和构建定义编出来的，再查游戏逻辑。源码在磁盘上相同，参与编译的路径取决于生成哪个目标。

进编辑器能正常开局，也能看到匹配规则执行，但在 GameLift 上看不到就绪消息。先确认正在运行的可执行文件是如何构建的。同一份 GameMode 源码，在不同 Target 中可以形成不同的程序。

## 为什么只看模块名不够？

个人工程的 Game Target 和 Server Target 都把 FPSTemplate 加入模块列表。真正区分二者的是 TargetType。随仓 SDK 规则先检查对应平台目录，再检查构建目标；SDK 目录存在且目标为 Server 时启用 WITH_GAMELIFT，普通目标或缺少 SDK 目录时把它置零。游戏模式的 BeginPlay 只有在这个宏启用时才调用初始化入口。[Server Target 选择游戏模块](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplateServer.Target.cs#L6-L14) [普通 Game Target 使用相同模块](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate.Target.cs#L6-L14) [随仓 SDK 的目标判定](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Plugins/GameLiftPlugin/Source/GameLiftServer/Source/GameLiftServerSDK/GameLiftServerSDK.Build.cs#L32-L65) [GameMode 里的编译边界](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L13-L19)

这意味着“插件在工程里”“模块能编译”“世界已 BeginPlay”分别只说明了一部分事情。启动日志中连初始化开头都没有时，先比对构建目标和 SDK 目录；代码根本没有包含在当前分支时，反复修改托管配置不会带来变化。

## 制作一张可复用的验证表

给 Game、Editor、Server 三个目标分别记录实际执行文件、目标类型、平台 SDK 路径是否存在、能否到达 GameLift 初始化。将这一步与远端托管状态分开检查。本文定位个人项目完成 GameLift 集成的固定提交，课程后续云端服务需要另有实现和证据。

## 对读位置

课程字幕定位到第 02 章第 007 节 03:41 的服务器 Target、第 04 章第 001 节 07:32 的服务端条件编译。源码链接固定在 Shuyang Xing 的个人学习提交 79b3193。
