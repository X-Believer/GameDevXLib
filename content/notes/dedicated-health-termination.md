---
title: "托管探针一直返回健康，服务器就一定能完成对局吗？"
subtitle: "从样例的恒真健康回调和结束通知，拆出需要独立观测的服务状态。"
kind: "课程对读"
group: "Dedicated Servers · 运行监测"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "GameLift OnHealthCheck OnTerminate ProcessEnding 生命周期 日志"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"结束通知和健康回调","url":"https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L96-L108"},{"label":"已登记日志的范围","url":"https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L110-L119"},{"label":"Stephen Ulibarri · 课程公开目录","url":"https://www.udemy.com/course/unreal-engine-5-dedicated-servers-with-aws-and-gamelift/"},{"label":"AWS · 游戏进程与托管服务的交互","url":"https://docs.aws.amazon.com/gameliftservers/latest/developerguide/gamelift-sdk-interactions.html"}]
---

一次对局在等待地图，另一次在写结算结果。如果监控看板只显示“进程健康”，运维人员很难区分两种情况。评估一条探针前，先问它实际测量了什么，再决定它能回答哪些问题。

把专用服务器和托管服务分开看。专用服务器运行地图和多人对局，GameLift 托管侧询问进程健康，并在需要收回进程时触发终止回调。玩家是否已经能加入，是关卡与会话自己的状态。测试时可以让服务器暂缓完成地图初始化，并记录托管健康回调和关卡就绪事件。前者已经返回成功而后者尚未出现时，就找到了原始症状的原因。终止分支也可以按这套思路看，沿回调、通知 `ProcessEnding` 和项目需要的对局收尾分别记录。

## 读取两个简短回调

本项目的健康回调写一条日志并返回 true。这验证了回调可以执行，但没有测量地图就绪、游戏线程是否持续推进或结算任务有无积压。终止回调同样简短：记录事件并调用 ProcessEnding。AWS 在生命周期文档还列出了结束后的 SDK 清理和日志收集。个人代码片段只展示了其中的通知步骤。[结束通知和健康回调](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L96-L108) [Stephen Ulibarri · 课程公开目录](https://www.udemy.com/course/unreal-engine-5-dedicated-servers-with-aws-and-gamelift/)

评估真实项目时，可先把“本局正在等玩家”“短暂负载上升”和“进程无法继续承接工作”分开定义。若每次查询都同步等待一个慢速依赖，探针自身可能变成干扰；可以在后台采样关键进度，让查询读一个近期状态，并附上最近成功时间。

## 验收时使用可辨认的记录

在测试环境分别观察正常结束、收到终止请求和某个内部任务迟迟未完成三种路径。为每条日志标明进程标识、会话和时间。个人工程登记了待采集日志的相对路径，应核对打包产物实际写入的位置，避免把“没有收集到日志”误判成“一切正常”。[已登记日志的范围](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L110-L119)

## 对读位置

课程字幕定位到第 04 章第 004 节 02:33 的结束回调、第 005 节 02:18 的健康状态。源码链接固定在 Shuyang Xing 的个人学习提交 79b3193。
