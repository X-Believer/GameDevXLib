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

想象这样一幕：玩家在 FrontendUI 菜单里按下“开始”，加载界面随之弹出，地图资源包很快读完了，可玩家控制器却还没准备好。如果这时过早撤掉遮罩，屏幕上虽然已经能看见世界，玩家的按键却可能暂时得不到响应。为了把这种滞后拆解清楚，排查时可以人为拖慢控制器初始化过程，再把地图完成回调、控制器可用以及遮罩移除这三个时间点分开记录下来。

<span id="哪一个条件还在等" aria-hidden="true"></span>
## 拆解卡在加载页的等待条件

在课程项目里，更新加载状态前会先比对地图回调所关联的 GameInstance，随后逐一核验地图切换标志、世界对象是否存在、世界是否已经执行 BeginPlay，以及首个玩家控制器是否已经出现。由于每个等待原因都分配了独立取值，这套检查结果非常适合拿来做诊断输出。不过，这里的就绪判定只要求存在首个玩家控制器；如果具体项目还要求本地 Pawn 完成附身或存档数据应用完毕，就必须自行补充对应的就绪条件。[按所属实例处理地图切换](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Subsystems/FrontendLoadingScreenSubsystem.cpp#L68-L87) [就绪检查与延迟移除](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Subsystems/FrontendLoadingScreenSubsystem.cpp#L187-L242)

当上述硬性条件全部通过后，项目会重新开启世界渲染，并从这一刻起借助平台时钟计算后续的额外等待时间。其中标作“等待纹理流送”的逻辑分支，实际比对的是已经流逝的秒数，而不是逐一核查每个纹理资源是否真正驻留。这种基于计时的遮罩策略能够带来平稳的视觉过渡，但它在低性能设备上能否盖住全部低清纹理，仍需要通过实际测试来验证；此外，当更早期的引擎预加载画面仍在活动状态时，更新函数也会主动避让。[显示、移除与预加载交接](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Subsystems/FrontendLoadingScreenSubsystem.cpp#L130-L184) [就绪检查与延迟移除](https://github.com/X-Believer/Learning_FrontendUI/blob/26541ff63ae080438df74b8b4aa11dea3fd2c9c2/Source/FrontendUI/Private/Subsystems/FrontendLoadingScreenSubsystem.cpp#L187-L242)

实际调试中，有时会遇到后置地图回调已经输出，界面却依然停留在加载页的情况。遇到这类现象，可以按顺序记录世界是否完成 BeginPlay、首个控制器是否已经就绪，以及额外等待究竟从何时起步，从而分辨各段耗时。若项目还要求玩家先附身 Pawn，也建议把附身发生的时间点一并纳入记录，方便和课程里较早触发的就绪条件作对比。

<span id="快加载与慢初始化要分别测" aria-hidden="true"></span>
## 把快加载和慢初始化分开测量

验证时可以先用资源体量很小的空地图观察额外等待的表现，再切换到测试关卡，记录控制器在较晚阶段才被获取的时刻。两次实验都应同时留存地图后置回调、最后一个就绪条件达成以及遮罩撤除的时间戳。如果在第二组测试中，延迟主要发生在控制器生成之前，那么单纯压缩末尾的额外等待时长，并不能消除这部分卡顿。

<span id="对读位置" aria-hidden="true"></span>
## 字幕节点与源码基线

排查时可对照英文字幕中的对应位置：第 09 章第 009 节 01:47 讲解显示策略，第 010 节 04:06 说明就绪条件，第 012 节 01:09 介绍移除处理。相关源码则固定在 Shuyang Xing 的个人学习提交 26541ff。
