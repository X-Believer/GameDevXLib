---
title: "为什么 GameLift 编译链接通过，换一台机器却启动失败？"
subtitle: "查看 Windows 导入库、延迟加载 DLL 与 UBT 运行时依赖的不同用途。"
kind: "课程对读"
group: "Dedicated Servers · 运行依赖"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Win64 GameLiftServerSDK DelayLoad RuntimeDependencies DLL 导入库 OpenSSL"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"随仓插件选择平台 SDK 目录","url":"https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Plugins/GameLiftPlugin/Source/GameLiftServer/Source/GameLiftServerSDK/GameLiftServerSDK.Build.cs#L32-L47"},{"label":"Win64 导入库、延迟加载和运行时依赖","url":"https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Plugins/GameLiftPlugin/Source/GameLiftServer/Source/GameLiftServerSDK/GameLiftServerSDK.Build.cs#L50-L60"},{"label":"游戏模块声明 SDK 依赖","url":"https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/FPSTemplate.Build.cs#L6-L14"},{"label":"Stephen Ulibarri · 课程公开目录","url":"https://www.udemy.com/course/unreal-engine-5-dedicated-servers-with-aws-and-gamelift/"}]
---

在开发机上通过链接，说明链接器能找到所需符号。另一台机器首次用到 SDK 时才报找不到库，问题通常已经从“工程能否编译”转到“运行时装载器能否取得依赖”。

## 三个相似名称解决三件事

游戏模块声明对 GameLiftServerSDK 的依赖；随仓插件在 Win64 的构建规则中添加 .lib 供链接，登记需要延迟加载的 DLL 名，并把具体的 DLL 路径登记为 RuntimeDependencies。前两项分别服务于链接和决定装载时机；最后一项帮助构建系统把该二进制纳入运行时交付。Linux 分支使用对应的共享库与平台目录，不能把 Windows 的路径假设搬过去。[随仓插件选择平台 SDK 目录](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Plugins/GameLiftPlugin/Source/GameLiftServer/Source/GameLiftServerSDK/GameLiftServerSDK.Build.cs#L32-L47) [Win64 导入库、延迟加载和运行时依赖](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Plugins/GameLiftPlugin/Source/GameLiftServer/Source/GameLiftServerSDK/GameLiftServerSDK.Build.cs#L50-L60) [游戏模块声明 SDK 依赖](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/FPSTemplate.Build.cs#L6-L14)

规则创建平台目录路径，并以目录是否存在判断 SDK 是否可用。目录存在并不证明其中每个文件、每个间接依赖的版本都吻合。第 04 章的 OpenSSL 一节也提醒读者检查相关运行库。应依本次构建的实际依赖清单去核查，避免开发机环境变量掩盖问题。

## 用纯净环境区分打包与链接

保存已成功链接的构建记录，再在独立测试环境观察服务器启动和首次 SDK 初始化分别在哪里失败。记录首个找不到的模块名，核对归档清单与构建规则的相对路径。若同一产物仅在装过开发 SDK 的机器可用，优先寻找尚未纳入交付的动态依赖，而不是重复编译相同的源文件。

## 对读位置

课程字幕定位到第 02 章第 012 节 01:53 的 SDK 构建、第 013 节 06:10 的插件集成、第 04 章第 009 节 03:14 的运行库交付。源码链接固定在 Shuyang Xing 的个人学习提交 79b3193。
