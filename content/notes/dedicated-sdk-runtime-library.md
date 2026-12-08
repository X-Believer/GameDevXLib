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

当游戏服务端在开发机上完成编译与链接后，复制到另一台机器却在首次调用 GameLift 接口时报错找不到库，问题往往不再出在静态编译阶段，而是落在了运行时的动态库装载环节。开发机链接成功只能说明链接器找到了所需符号，却不能保证目标机器的运行时装载器在交付包里找得到对应的二进制依赖。

<span id="三个相似名称解决三件事" aria-hidden="true"></span>

## 拆解三类构建声明与目录检查边界

在排查这类跨机启动失败时，先理清构建脚本里三项看似相近的配置各自负责什么，再核对平台目录检查的局限性。游戏模块通常会声明对 `GameLiftServerSDK` 的依赖 [游戏模块声明 SDK 依赖](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/FPSTemplate.Build.cs#L6-L14)；随仓插件在 `Win64` 构建规则中则会把导入库交给链接器处理，登记需要延迟加载的动态库名称，并将具体的动态库路径写入 `RuntimeDependencies`。前两项分别作用于链接阶段与装载时机控制，而 `RuntimeDependencies` 则帮助构建系统把目标二进制纳入运行时交付清单。 [Win64 导入库、延迟加载和运行时依赖](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Plugins/GameLiftPlugin/Source/GameLiftServer/Source/GameLiftServerSDK/GameLiftServerSDK.Build.cs#L50-L60)切换至 `Linux` 分支时，应当改用对应的共享库与平台目录设定，不能直接套用 `Win64` 的路径假设。 [随仓插件选择平台 SDK 目录](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Plugins/GameLiftPlugin/Source/GameLiftServer/Source/GameLiftServerSDK/GameLiftServerSDK.Build.cs#L32-L47)

构建规则在判断 SDK 是否可用时，常见做法是拼出平台目录路径并检查目录是否存在。然而目录存在并不等同于目录里的每个文件、每个版本号以及每层间接依赖都齐备无误。课程第 04 章的 `OpenSSL` 相关内容也提示需要留意运行库依赖；实际排查时应结合本次构建生成的依赖清单逐项核对，防止开发机环境变量或本机搜索路径掩盖缺失的库文件。

<span id="用纯净环境区分打包与链接" aria-hidden="true"></span>

## 用独立环境区分打包缺失与链接问题

定位这类故障时，建议保留一份已通过链接的构建记录，随后在未安装开发 SDK 的独立测试环境中运行同一份交付产物，观察失败发生在进程启动阶段还是首次初始化 SDK 阶段。记录系统报出的首个缺失模块名称，再对照归档包内容与构建规则中的相对路径，确认目标文件是否被真正打进发布包。如果同一份构建产物只有在装过开发 SDK 的机器上才能正常启动，通常应当优先排查尚未纳入交付的动态依赖，而不是盲目反复重编相同的源文件。

<span id="对读位置" aria-hidden="true"></span>

## 课程时间点与源码参考位置

若需回看对应步骤与实现细节，课程字幕定位可参考第 02 章第 012 节 `01:53` 的 SDK 构建、第 02 章第 013 节 `06:10` 的插件集成，以及第 04 章第 009 节 `03:14` 的运行库交付。涉及的源码对照可定位至 Shuyang Xing 的个人学习提交 `79b3193`。
