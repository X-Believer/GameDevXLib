---
title: "交付专用服务器给同事，应交编译目录，还是完成打包的归档？"
subtitle: "围绕个人项目的 BuildCookRun 脚本，辨认目标程序、已处理资源和最终输出位置。"
kind: "课程对读"
group: "Dedicated Servers · 构建交付"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "UAT BuildCookRun Cook Stage Archive Win64 Dedicated Server 打包"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"归档路径、工具和服务器打包参数","url":"https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/PackageServer.ps1#L1-L11"},{"label":"构建目标使用的模块","url":"https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplateServer.Target.cs#L6-L14"},{"label":"Stephen Ulibarri · 课程公开目录","url":"https://www.udemy.com/course/unreal-engine-5-dedicated-servers-with-aws-and-gamelift/"}]
---

本机在 IDE 里能启动服务器，不代表同事手里已经有可运行的交付物。编辑器和开发机拥有许多没随编译产物一起分发的资源。项目把构建、Cook、Stage 和 Archive 都写进同一份脚本，这让输出范围有迹可循。

## 顺着打包参数定位交付边界

脚本从项目目录推导工程文件，传入显式的服务器目标，以 Win64 Development 配置执行。参数选择 server、noclient，启用资源烹制与打包，最后写入可通过参数覆盖的归档目录。脚本还把 UAT 的退出码返回给外层，适合自动化系统据此判断命令是否成功。引擎位置是作者机器上的固定路径，复用时要先确认构建机安装布局。[归档路径、工具和服务器打包参数](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/PackageServer.ps1#L1-L11) [构建目标使用的模块](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplateServer.Target.cs#L6-L14)

归档存在只意味着目录存在。上一次构建也可能留下同名输出；所以交付记录还应包括本次退出码、产物更新时间、目标配置以及作为入口的可执行文件。正式验证可以在一套独立环境里解开归档，查看能否启动预期地图、能否持续输出日志，再决定是否上传。

## 将问题划分到各自阶段

找不到服务器目标，先检查 Target 名与项目模块；可执行文件存在却读不到关卡，查 Cook 和打包内容；UAT 报成功但发布流水线拿到旧包，查归档路径与产物筛选。本文依据已提交的脚本梳理工程步骤，未在云端部署或执行新的构建。

## 对读位置

课程字幕定位到第 02 章第 007 节 03:41 的目标名、第 04 章第 008 节 03:06 的打包目录。源码链接固定在 Shuyang Xing 的个人学习提交 79b3193。
