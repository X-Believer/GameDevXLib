---
title: "《Haunt》如何区分走路与举手电筒"
subtitle: "把手势放回活动情境中，分别测误触发和漏识别。Dewi Tanner 的 Kinect 项目复盘提供了一个能重做的小实验。"
kind: "行业报道"
group: "Game Developer · 开发复盘"
year: "2012"
categories: ["industry","design"]
sourceAuthors: ["Dewi Tanner"]
keywords: "Haunt NanaOnSha Kinect 体感 输入意图 手势 交互上下文 可用性"
status: "开发成员复盘专题研读"
sources: [{"label":"Dewi Tanner · 2012 年 6/7 月原刊，2024 年重发，见 Modularized approach to Kinect scanning","url":"https://www.gamedeveloper.com/design/classic-postmortem-nanaonhas-haunt-2012"}]
---

在《Haunt》这款 Kinect 鬼屋冒险里，玩家一边穿过房间，一边用动作引导屏幕里的手电筒光束。哪怕只是想把光线扫向门缝，身体也容易跟着偏过去，于是开发团队必须划分哪些动作代表移动、哪些动作代表照明，并让玩家当场看清游戏是否做出了回应。

<span id="一只挥动的手可能在做两件完全不同的事" aria-hidden="true"></span>

## 只检查当下需要的动作

人站着会自然调整重心，走动时手臂也会随之摆动。如果系统在每一帧都试图从大量手势里猜出一个结果，日常动作就很容易误触发玩家没打算做的操作。为此，《Haunt》把不少交互收窄到当前情境，只核对眼下需要用到的动作，再把系统接受的反馈清晰呈现给玩家；团队也将这种做法与过往体感作品中的误识别经历联系起来。 [开发团队对输入模块的回顾](https://www.gamedeveloper.com/design/classic-postmortem-nanaonhas-haunt-2012)

<span id="走路和照明为什么可以同时做" aria-hidden="true"></span>

## 为什么导航允许同时输入，以及如何分开记录两类错误

导航是复盘中提到的一个例外。系统可以借助脚部与膝盖信号驱动前进，同时用双臂控制手电筒朝向，因为这两组输入落在不同的身体部位。不过，走路所需的动作幅度依然需要仔细调试，团队也尝试让镜头自动绕过转角；这并没有解决全部问题，但说明放开同时输入要有明确依据，核心在于厘清这两个意图究竟靠什么区分。 [步行导航与手电筒](https://www.gamedeveloper.com/design/classic-postmortem-nanaonhas-haunt-2012)



## 分开记录两种相反的错误

在原型阶段，可以录制三组动作来分别观察相反的错误：站着转动手电筒、原地踏步同时维持照明方向，以及自然调整站姿。测试时先由试玩者口头说明意图，再对照角色是否执行相应动作。只想照明却往前走属于误触，已经踏步却停在原地属于漏检。调高阈值也许能压低误触，但也可能让漏检变多，因此在改动前应先明确当前房间重点考验哪类输入，随后用同一批动作重新验证。这套排查思路同样可用于手柄复合操作，尤其是同一按键既能触发交互又会改变角色状态的情景。
