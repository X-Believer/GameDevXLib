---
title: "一帧耗时 29 ms，物理模拟该走几步？"
subtitle: "读 Glenn Fiedler 的 Fix Your Timestep!，手算六次不均匀的显示帧，再用 Epic 文档核对 UE 物理子步的职责。"
kind: "文章精读"
group: "游戏物理"
year: "2004"
categories: ["engine", "authors"]
sourceAuthors: ["Glenn Fiedler"]
status: "原文精读"
keywords: ["固定时间步", "物理子步", "fixed timestep", "accumulator", "插值", "Chaos", "Max Substeps", "确定性", "spiral of death"]
related: ["fiedler-snapshot-interpolation", "thorson-moving-platforms", "ue-gameplay-timer-cadence"]
sources:
  - label: "Glenn Fiedler · Fix Your Timestep! · 作者全文"
    url: "https://gafferongames.com/post/fix_your_timestep/"
  - label: "Epic · Physics Sub-Stepping · 设置、回调与开销"
    url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/physics-sub-stepping-in-unreal-engine"
---

## 一次卡顿改变了什么？

给弹簧门两次同样的推力，第二次恰好赶上一帧尘埃特效的卡顿。如果程序直接把每帧耗时交给积分器，两次运行走过同样长的一秒，计算途中采用的步长却不同，门撞上门框的位置也可能跟着变。Fiedler 就从这个例子拆开了数值计算、模拟调度和画面显示。 [作者原文](https://gafferongames.com/post/fix_your_timestep/)

一种做法是把长帧切小，最后留一段不足整步的时间也当场算完。另一种做法是始终按同样大小推进，余下的时间留到以后。这两种办法在长帧里都会连走几步，只有后者确保每次交给积分器的步长相同。它便于比较回放；要进一步保证跨机器逐位一致，还需要控制输入采样、运算次序和浮点行为。[原文 Semi-fixed timestep 与 Free the physics](https://gafferongames.com/post/fix_your_timestep/)

## 把六次显示帧算一遍

本站实验把步长设为 10 ms，物体以每毫秒一单位的速度直线运动，从位置零开始。每行先加上这次显示耗时，能凑足几整步就执行几步。最后一栏用剩余时间占一个整步的比例，在最近两次**已完成**的物理状态间插值。

| 显示耗时 | 本帧执行步数 | 剩余时间 | 最近物理位置 | 画面位置 |
| ---: | ---: | ---: | ---: | ---: |
| 10 ms | 1 | 0 ms | 10 | 0 |
| 4 ms | 0 | 4 ms | 10 | 4 |
| 29 ms | 3 | 3 ms | 40 | 33 |
| 7 ms | 1 | 0 ms | 50 | 40 |
| 16 ms | 1 | 6 ms | 60 | 56 |
| 34 ms | 4 | 0 ms | 100 | 90 |

第三行最容易算错。前一行留下 4 ms，加上 29 ms 一共有 33 ms。走三步后，最近两个已知位置是 30 和 40，余量占整步的三成，因此画面显示 33。现实时间此刻已经过 43 ms，画面落后一个固定步。这是选取两个已知端点的代价。拿这个插值位置去覆盖物理位置，会把显示平滑引入下一步的模拟。

<figure class="archive-figure">
  <img src="../../labs/archive-figures/fixed-step-29ms-zh.svg" width="720" height="420" loading="lazy" decoding="async" alt="上帧留下 4 ms，本帧加入 29 ms。物理推进三个整步，余 3 ms 用来在位置 30 与 40 之间插值。">
  <figcaption>本站原创示意 · 上帧留下 4 ms，本帧加入 29 ms。物理推进三个整步，余 3 ms 用来在位置 30 与 40 之间插值。</figcaption>
</figure>

## 追不上时，应该牺牲什么？

若模拟 10 ms 世界时间需要花 13 ms 真实 CPU 时间，累积的欠账会继续增长。给每个显示帧规定最大补算步数可以避免一次更新无限变长，但必须决定积压时间是否保留、什么时候允许模拟时间落后。面试时可以用暂停调试器再继续作为追问：如果刚回来就补算过去的十秒，用户得等多久才能重新操作？

可以给上表再加一列“每次最多两步”，分别按保留欠账和主动舍弃超额时间重算。第三行都只执行两步，下一行可用的时间却可能不同。把这种过载策略单独写进设计，比只说“物理用了固定帧率”更容易定位卡顿。

## 在 UE 里检查哪一层？

Epic 的 Physics Sub-Stepping 文档列出最大子步时长与最大子步数，也说明碰撞回调在子步完成后交给游戏逻辑，同一显示帧可能收到一对接触开始、结束通知。搭一扇摆门时，可以同时记录显示帧号、回调种类和摆角，先看卡顿改变了接触还是只改变了画面，再改物理配置。如果每个回调都会播放声音，还应检查一次接触在同一帧里究竟触发了几次声音。[Epic 关于子步设置与回调的说明](https://dev.epicgames.com/documentation/en-us/unreal-engine/physics-sub-stepping-in-unreal-engine)

上表是已核算的一维实验。UE 的子步配置有自己的分割规则和上限；验证具体版本时应以引擎实际设置与采样为准。网络快照也会用两个状态插值，但它的时间来自服务器采样与网络缓冲，在本例中插值两端都来自同一台机器的物理模拟。[站内延伸：网络快照插值](/notes/fiedler-snapshot-interpolation/)
