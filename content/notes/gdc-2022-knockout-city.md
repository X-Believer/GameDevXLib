---
title: "两个组件互相读，谁先得到这一帧的值？"
subtitle: "Chris McEvoy 在 GDC 2022 拆解《Knockout City》实体系统。用一次互读和一次延迟写入，分清等待次序、可见性与可重演结果。"
kind: "GDC 精读"
group: "GDC 2022"
year: "2022"
categories: ["gdc","engine"]
keywords: ["Knockout City","Chris McEvoy","Velan Studios","Viper","并行实体系统","跨组件读取","数据依赖","确定性","延迟写入","wait_order","状态回溯","组件调度"]
speakers: ["Chris McEvoy"]
status: "全场转录精读"
sources:
  - label: "GDC Vault · 官方场次和带英文字幕的全场录像"
    url: "https://www.gdcvault.com/play/1028073/-Knockout-City-s-Parallel"
  - label: "Chris McEvoy · Velan Studios 的 Viper 引擎与脚本概览"
    url: "https://medium.com/velan-studios/introducing-viper-273d41b8c507"
related: ["gdc-2022","gdc-2017-overwatch","gdc-2018-rollback"]
---

一个组件每秒把球向右移动五个单位，看起来只需读出位置、加一段位移、再写回去。《Knockout City》却把位置放在另一个组件中。两个组件可能在不同工作线程处理同一事件，位置组件此刻也可能正在修改自己的状态。玩法作者写下这几行时，需要一个明确的约定：他读到的是上个模拟步的值、本事件刚更新的值，还是自己刚写、别人尚未看到的值？[12:00，示例脚本](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_119.vtt)

**阅读依据**　Chris McEvoy 是 Velan Studios 维护该实体系统的程序员。本文通读 GDC Vault 2022 官方录像自带的英文字幕，含 52:54 开始的现场问答和接近 60:00 的致谢。视频字幕有短暂空档和少数术语转写误差，播放器未标注制作方式。文中的时分秒对应播放器进度，时间链接打开该位置的原始英文字幕片段。讲者另写的 Viper 概览用于核对引擎背景。[官方录像与讲者](https://www.gdcvault.com/play/1028073/-Knockout-City-s-Parallel) · [52:54，问答开始](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_528.vtt) · [Viper 工程概览](https://medium.com/velan-studios/introducing-viper-273d41b8c507)

## 先写下一个读操作能承诺什么

这是一款在线团队躲避球游戏，玩家靠传球、投掷、接球和闪避争取优势。设想接球动作与飞行中的球正好在同一步相遇。编写接球判定的人首先得知道，这是拿球移动前的位置检查，还是用移动后的位置检查。若要在纠正网络状态后重演这一步，也得遵守同样的读取约定。这是假设场景，用来说明并行和回溯为何涉及玩法语义。 [Velan Studios 游戏介绍](https://www.velanstudios.com/games?game=knockout-city) · [GDC 场次](https://www.gdcvault.com/play/1028073/-Knockout-City-s-Parallel)

一个事件可以同时交给很多组件处理。假设 A 读取 B，最直接的承诺是让 A 等到 B 处理完本事件，再取得 B 的值。现在把要求反过来加一次：B 也得读取 A。两边如果都坚持等对方先结束，这个事件就走不完。这里甚至还没涉及网络，问题已经出现。[20:36，讲者构造双向读取](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_205.vtt)

Velan 的运行时沿着等待关系查找环。必须破环时，系统按实体 GUID 选择，同一实体内再用组件索引确定次序。被选中先走的组件可能读到另一方处理本事件之前的状态。这个代价值得让玩法作者知道：反复执行能选中同一方，并不意味着双方都拿到了对方的新值。若玩法规则真的要求联立求解，选一个稳定赢家也无法替它解方程。[24:45，先走的一方读到什么](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_247.vtt) · [25:21，稳定的选择依据](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_253.vtt)

## 为什么 C 能读回自己的修改，A 暂时看不到？

跨组件写操作先记入待提交队列，等所有组件处理完**当前事件**再应用。这个边界比渲染帧更细。若玩法脚本 C 刚给 B 设置了一个值，下一行又读回 B，直接读共享状态就会看到旧值。Velan 的脚本运行时先查当前任务自己排队的写操作，因此 C 能读到自己的修改。问答里 McEvoy 专门澄清了这一点：查看范围只到自己的队列。[27:18，何时提交跨组件写入](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_272.vtt) · [28:07，检查待写队列](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_280.vtt) · [59:25，查看范围的澄清](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_593.vtt)

用一个灯光面板想象它的效果。亮度组件先自行把值更新成 4，旁边的指示器 A 读到 4。控制旋钮 C 随后把同一个属性设为 9，再读回时 C 看见 9。事件结束后提交，下一事件开始时公共值才是 9。这样，调试器若只打一个“当前亮度”，开发者可能误以为 A 有问题。更有解释力的日志还要记下**谁在读、哪个事件、写入是否已提交**。这组数值是本站演算。

## 有了正确次序，怎么少等几次？

调度器记录哪类组件在处理哪种事件时常常等另一类。在 A 确实得等 B 时，提高 A 的排序值，降低 B 的排序值。处理下一次同类事件时，再按排序安排入队。这样得到的是一条更有希望少等的队列。问答明确说明，B 类的全部任务无须执行完毕才轮到 A 类，个别组件仍可能需要等待。若把优化误写成按类型全体同步，性能测到的就是另一种实现了。[38:36，更新等待次序](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_385.vtt) · [57:05，入队次序与实际执行](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_570.vtt)

同一套可见性约定也影响实体出生。生成者要能立即配置新对象，其他组件却不应偶然查到一个初始化只做了一半的对象。Velan 的查询接口知道调用者是谁：已完成创建的实体可以返回，创建中的实体只对它的创建组件提前可见。对一个全局对象列表加锁能够保障访问安全，却没有回答“注册到哪个时点，玩法才应该看见它”。[33:41，新实体的查询条件](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_336.vtt)

## UE 练习：先算出两个数，再考虑开线程

在一个普通 Actor 里把 A、B 设为 2、5。事件开始后，每个组件都要读对方，再把自己改成读数加一。练习规定组件改自己的值时立即生效，且在读取之前没有其他写入。在游戏线程上用蓝图或普通 C++ 就能复现下表，差别来自读取约定。

<figure class="archive-figure">
  <img src="../../labs/archive-figures/knockout-event-order-zh.webp" width="900" height="570" loading="lazy" decoding="async" alt="A 先读得到最终值 6、7，B 先读得到 4、3，双方都读旧快照得到 6、3。">
  <figcaption>本站数值练习。前两行中，后处理的一方读到了已经改过的值。</figcaption>
</figure>

| 本次试验的读取约定 | A 的计算 | B 的计算 | 事件结束时（A，B） |
| --- | --- | --- | --- |
| 破环时选 A 先处理 | 旧 B 为 5，得到 6 | 新 A 为 6，得到 7 | （6，7） |
| 破环时选 B 先处理 | 新 B 为 3，得到 4 | 旧 A 为 2，得到 3 | （4，3） |
| 双方都读取事件前的快照 | 旧 B 为 5，得到 6 | 旧 A 为 2，得到 3 | （6，3） |

给 A、B 分配固定的逻辑标识，从同一组初值重置后，分别按 A、B 与 B、A 的登记顺序构建组件列表。第一次故意按登记顺序处理，会得到前两种结果。第二次按较小逻辑标识选 A，两个列表都应得到（6，7）。最后一次让双方从同一份只读输入计算，再一起写入输出，都应得到（6，3）。这能单独验证可见性约定，不能据此推断实际任务系统的加速比。

为什么值得保留第三行？McEvoy 在结尾说，若重做系统，他会考虑让跨组件读取默认使用**上个模拟步**的数据，许多玩法可能足够用。表里的旧快照是这个简化方向的一步实验。若一条连锁机关必须在当前事件立即响应，第三行就会改变玩法，应在接口里明确写出这项依赖。团队的快照比较工具同样限定了验证范围：它会重演同一步并定位字段差异，讲者说明当时只承诺本机重演，跨硬件浮点逐位一致是另一项工程目标。[43:57，重演比较工具](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_439.vtt) · [45:14，本机边界](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_451.vtt) · [51:13，讲者希望改的默认值](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_511.vtt)
