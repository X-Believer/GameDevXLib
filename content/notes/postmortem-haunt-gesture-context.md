---
title: "《Haunt》如何知道你是在走路，还是在举手电筒？"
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

《Haunt》是一款用 Kinect 体感操控的鬼屋冒险。你一面穿过房间，一面用手给屏幕里的手电筒指方向。只想把光扫向门缝时，身体也会不自觉地偏过去。团队要决定哪些部位的动作算走路，哪些算照明，还得让玩家在鬼屋里马上看出游戏听懂了没有。

## 一只挥动的手可能在做两件完全不同的事

人自然站立时会换重心，走动时手臂也会摆动。若每一帧都要求系统从许多手势中猜一个答案，普通动作很容易触发玩家没打算执行的指令。《Haunt》的团队把很多互动限制在当前情境，只检查眼下需要的动作，再让玩家看见系统接受了什么。开发者把这种组织方式和早期在体感游戏里遇到的误识别联系起来。[开发团队对输入模块的回顾](https://www.gamedeveloper.com/design/classic-postmortem-nanaonhas-haunt-2012)

## 走路和照明为什么可以同时做？

导航是复盘中点出的例外。系统可以观察脚和膝盖来驱动前进，同时用手臂指向手电筒；这两组信号来自不同身体部位。制作上仍然要费心调节走动所需的动作幅度，团队也尝试让镜头自动绕过转角。它并没有消除全部难题，但说明“允许同时输入”需要一条具体理由：这两个意图到底靠什么区分？[步行导航与手电筒](https://www.gamedeveloper.com/design/classic-postmortem-nanaonhas-haunt-2012)

## 分开记录两种相反的错误

给原型录三段动作：站着转动手电筒、原地踏步并保持照明方向、自然调整站姿。请试玩者先说出意图，再看角色是否执行。只想照明却前进属于误触；明确踏步却站着不动属于漏检。提高阈值可能减少前者，也可能让后者变多。调整前先确定当前房间要考验哪种输入，再用同一批动作复测。这一方法也适用于手柄复合操作，尤其是同一个按钮既能触发互动又能推动角色状态时。
