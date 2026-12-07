---
sourceAuthors: ["Tom Looman"]
year: ""
keywords: ""
title: "Tom Looman 的 UE C++ 教程"
subtitle: "从合作 Roguelike 示例入手，阅读 C++ 玩法系统与性能分析教程。"
kind: "教程导读"
group: "开发者教程"
categories: ["authors","engine","source"]
status: "资料导读"
sources: [{"label":"Project Orion 项目介绍","url":"https://tomlooman.com/unreal-engine-sample-game-action-roguelike/"},{"label":"Tom Looman 教程主页","url":"https://tomlooman.com/"}]
---

<span id="从-project-orion-开始" aria-hidden="true"></span>

## 从 Project Orion 顺藤摸瓜

当你已经能够在 Unreal Engine 中编写基础的 Actor 后，Tom Looman 的 Project Orion 提供了一个完整的技能系统，适合用来追踪一条端到端的调用链。学习时不需要一上来通读全部源码，更务实的做法是先在工程里让一个技能成功启动一次，再顺着执行路径往回拆解关键节点：首先确认玩家输入传递到了哪一层，接着找到 Action 是在哪个时机校验并确认自身可以运行的，最后厘清是由哪部分逻辑向画面或界面输出可见反馈。 [Project Orion 项目介绍](https://tomlooman.com/unreal-engine-sample-game-action-roguelike/)

沿这条主线推进功能开发时，联机或生命周期问题往往会随之上浮。一旦遇到目标对象在角色重生后消失，或者中途加入游戏的客户端缺失同步状态，再回到这套教程体系里按具体故障去查阅对应文章，学习路径会清晰得多。

<span id="继续阅读" aria-hidden="true"></span>

## 深入追踪与继续阅读

在进一步阅读与实践时，建议先在工程里挑定一个具体系统，从最初的输入响应顺着函数调用链一路追查到最终落地的游戏状态。对照学习过程中，可以把自己的实现方案与官方示例并排记录下来，同时在笔记里写明所使用的引擎版本和具体的复现步骤，方便后续排查差异。

站点内同时列有公开教程、示例工程和付费课程。 [Tom Looman 教程主页](https://tomlooman.com/)完成基础追踪后，读者可以根据当前阶段的需求，选择沿着 C++ 教程或优化教程这两个入口继续深入阅读。
