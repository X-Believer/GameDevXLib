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

在编辑器里能正常开局，匹配规则也在执行。把同一份 GameMode 部署到 GameLift，面板却一直收不到进程就绪。此时可以先看手里的可执行文件是由哪个 Target 构建的。两个 Target 共用同一份源码，预处理阶段选中的 `BeginPlay` 代码可以不同。

## 为什么只看模块名不够？

个人工程的 Game Target 和 Server Target 都把 FPSTemplate 加入模块列表。真正区分二者的是 TargetType。随仓 SDK 规则先检查对应平台目录，再检查构建目标；SDK 目录存在且目标为 Server 时启用 WITH_GAMELIFT，普通目标或缺少 SDK 目录时把它置零。游戏模式的 BeginPlay 只有在这个宏启用时才调用初始化入口。[Server Target 选择游戏模块](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplateServer.Target.cs#L6-L14) [普通 Game Target 使用相同模块](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate.Target.cs#L6-L14) [随仓 SDK 的目标判定](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Plugins/GameLiftPlugin/Source/GameLiftServer/Source/GameLiftServerSDK/GameLiftServerSDK.Build.cs#L32-L65) [GameMode 里的编译边界](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L13-L19)

这意味着“插件在工程里”“模块能编译”“世界已 BeginPlay”分别只说明了一部分事情。启动日志中连初始化开头都没有时，先比对构建目标和 SDK 目录；代码根本没有包含在当前分支时，反复修改托管配置不会带来变化。

## 制作一张可复用的验证表

给 Game、Editor、Server 三个目标分别记录实际执行文件、目标类型、平台 SDK 路径是否存在、能否到达 GameLift 初始化。将这一步与远端托管状态分开检查。本文定位个人项目完成 GameLift 集成的固定提交，课程后续云端服务需要另有实现和证据。

## 对读位置

课程字幕定位到第 02 章第 007 节 03:41 的服务器 Target、第 04 章第 001 节 07:32 的服务端条件编译。源码链接固定在 Shuyang Xing 的个人学习提交 79b3193。
