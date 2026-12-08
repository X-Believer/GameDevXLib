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

<span id="读取两个简短回调" aria-hidden="true"></span>
## 从两个简短回调看“健康”与“结束”的边界

想象这样一个排查现场：GameLift 控制台已经显示某个游戏进程处于健康状态，但玩家却迟迟无法加入对局。要定位这种延迟，可以在测试服务器上让地图初始化先暂缓一步，分别记下 GameLift 发起健康查询的时间点，以及游戏侧触发关卡就绪事件的时间点。如果这两条时间戳之间隔了数秒，就能直接解释为什么健康状态亮起之后，房间入口依然处于等待状态。

将视角切到进程被 GameLift 回收的阶段，同样需要把动作拆开观察：终止回调何时抵达、何时发出 `ProcessEnding`，以及游戏自身是否走完了对局结算流程。在个人学习代码片段中，健康回调只做一件事——写一条日志并返回 `true`；这只能说明回调函数被成功调用过，并不能证明地图已经就绪、游戏线程还在正常推进，或者结算写盘任务没有积压。终止回调也同样精简，只记录事件并调用 `ProcessEnding`，而 AWS 生命周期文档中提到的结束后续步骤还包括 SDK 清理与日志收集，个人代码片段呈现的只是其中的通知环节。[结束通知和健康回调](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L96-L108) [Stephen Ulibarri · 课程公开目录](https://www.udemy.com/course/unreal-engine-5-dedicated-servers-with-aws-and-gamelift/)

<span id="验收时使用可辨认的记录" aria-hidden="true"></span>
## 拆分状态定义、探针采样与可辨认的验收记录

当把思路带入真实项目评估时，可以先将“对局正在等待玩家”“短时负载抬升”与“进程已无法承接新工作”这几种状态明确区分开。如果健康检查在每次被询问时都同步等待某个慢速依赖，探针本身就可能变成系统负担或干扰源；一种可行的做法是在后台周期性采样关键进度，让回调只读取最近一次采样状态并附带最近成功的时间戳。

在测试环境中做验收时，建议把正常结束、收到终止请求以及某个内部任务长期未完成这三条路径分开观察。每条日志都应带齐进程标识、游戏会话与时间信息；同时，针对个人工程里登记的待采集日志相对路径，需要对照打包产物实际写入的目录位置，避免把“日志未被采集到”误判成“运行一切正常”。[已登记日志的范围](https://github.com/X-Believer/Learning_DedicateServer/blob/79b31936478d57482efee72c6cee0d6e1a8f5b91/Source/FPSTemplate/Private/Game/ShooterGameMode.cpp#L110-L119)

<span id="对读位置" aria-hidden="true"></span>
## 课程定位与代码对照说明

如果需要对照课程时间线与代码细节，课程字幕对应的位置分别为第 04 章第 004 节 02:33 处的结束回调讲解，以及第 04 章第 005 节 02:18 处的健康状态讲解；涉及的源码参考固定在 Shuyang Xing 的个人学习提交 `79b3193`。
