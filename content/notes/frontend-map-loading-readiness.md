---
title: "地图已加载，为什么还要多留一会儿遮罩？"
subtitle: "拆开地图回调、首个控制器就绪和基于真实时间的等待。"
kind: "课程对读"
group: "FrontendUI · 加载画面"
categories: ["courses","engine","source"]
sourceAuthors: ["Vince Petrelli","Shuyang Xing"]
keywords: "LoadingScreen Tick GameInstance Streaming PreLoadMap BeginPlay"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"按所属实例处理地图切换","url":"https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Subsystems/FrontendLoadingScreenSubsystem.cpp#L68-L87"},{"label":"显示、移除与预加载交接","url":"https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Subsystems/FrontendLoadingScreenSubsystem.cpp#L130-L184"},{"label":"就绪检查与延迟移除","url":"https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Subsystems/FrontendLoadingScreenSubsystem.cpp#L187-L242"},{"label":"Vince Petrelli · 课程公开目录","url":"https://www.udemy.com/course/ureal-engine-5-cpp-advanced-frontend-ui-programming/"}]
---

切换地图时，资源包读完、游戏世界开始运行、玩家有可用的控制器，是三个不同的时刻。若载入结束回调直接揭开遮罩，玩家就可能看见尚未准备好输入的画面。检查时先明确这款游戏认为什么算“可以把画面交给玩家”。

设想玩家在前端菜单点了开始，要进入第一张游戏地图。加载画面负责遮住菜单离开与场景接管之间的间隙。这个工程的子系统把“还能等待什么”写成多个条件，帮助界面在真正切换输入与画面之前继续保留遮罩。

## 哪一个条件还在等？

课程项目对比地图回调所关联的 GameInstance，再更新加载标志。随后逐项检查地图切换标志、世界是否存在、是否已经 BeginPlay、首个玩家控制器是否存在。代码为每个等待理由赋值，很适合放进诊断信息。这个定义只要求有首个控制器，特定游戏若需要本地 Pawn 已附身或存档已应用，还需要给出自己的判定。[按所属实例处理地图切换](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Subsystems/FrontendLoadingScreenSubsystem.cpp#L68-L87) [就绪检查与延迟移除](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Subsystems/FrontendLoadingScreenSubsystem.cpp#L187-L242)

硬性条件都通过时，项目重新启用世界渲染，并从此时开始用平台时钟计算额外等待。标作“等待纹理流送”的分支实际比较的是经过的秒数；它没有检查每个纹理资源是否真的驻留。定时遮罩能提供稳定的视觉过渡，在慢设备上能否盖住全部低清纹理要实测。更早的引擎预加载画面仍活动时，更新函数会避让。[显示、移除与预加载交接](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Subsystems/FrontendLoadingScreenSubsystem.cpp#L130-L184) [就绪检查与延迟移除](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Subsystems/FrontendLoadingScreenSubsystem.cpp#L187-L242)

一种典型现象是后置地图回调已经打印，画面仍停留在加载页。此时依次记录世界是否 BeginPlay、是否已经存在首个控制器、何时开始额外等待，就能区分各阶段用了多久。若你的游戏需要先给玩家附身 Pawn，也应把该时机记录在测试里，方便和课程里较早的就绪条件做对照。

## 快加载与慢初始化要分别测

先用资源很小的空地图观察额外等待，再在测试关卡中记录较晚取得控制器的时刻。两次都记录地图后置回调、最后一个就绪条件满足和遮罩移除。若第二次测试的延迟出现在控制器生成以前，缩短末尾等待时间解决不了这部分开销。

## 对读位置

英文字幕定位到第 09 章第 009 节 01:47 的显示策略、第 010 节 04:06 的就绪条件、第 012 节 01:09 的移除处理。源码链接固定在 Shuyang Xing 的个人学习提交 26541ff。
