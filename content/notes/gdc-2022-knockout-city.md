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

一个组件每秒把球向右移动五个单位，表面上看只需读取位置、加上位移再写回即可。但在《Knockout City》里，位置存放在另一个组件中，两个组件可能在不同工作线程处理同一事件，位置组件甚至正在改写自己的状态。玩法逻辑写下读取调用时，究竟拿到的是上一模拟步的值、本事件刚更新的值，还是本任务刚排队、别人尚未看到的值？[12:00，示例脚本](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_119.vtt)

**阅读依据**　Chris McEvoy 是 Velan Studios 维护该实体系统的程序员。本文通读 GDC Vault 2022 官方录像自带的英文字幕，涵盖 52:54 开始的现场问答与接近 60:00 的结尾致谢；字幕存在短暂停顿与少量术语转写误差，播放器未说明制作方式。文中时分秒对应播放器进度，时间链接打开原始英文字幕片段，讲者另写的 Viper 概览用于补充引擎背景。[官方录像与讲者](https://www.gdcvault.com/play/1028073/-Knockout-City-s-Parallel) · [52:54，问答开始](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_528.vtt) · [Viper 工程概览](https://medium.com/velan-studios/introducing-viper-273d41b8c507)

<span id="先写下一个读操作能承诺什么" aria-hidden="true"></span>
## 先写清读取约定，再谈并行与回溯

《Knockout City》是一款主打传球、投掷、接球与闪避的在线团队躲避球游戏。设想接球动作与飞行中的球在同一步相遇：编写接球判断时，必须明确此刻比对的是位移前还是位移后的位置；网络状态修正后重演同一步时，同样要遵守这套读取规则。这是一个假设情景，用来说明线程并行与状态回溯为何会直接牵动可见的玩法结果。[Velan Studios 游戏介绍](https://www.velanstudios.com/games?game=knockout-city) · [GDC 场次](https://www.gdcvault.com/play/1028073/-Knockout-City-s-Parallel)

当多个组件同时响应同一事件时，若组件 A 读取组件 B，最直观的做法是让 A 等 B 完成本事件后再取值；可一旦 B 也反过来读取 A，双方互相等待就会让事件卡死，连网络同步都还没登场问题就已经发生。[20:36，讲者构造双向读取](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_205.vtt)

Velan Studios 的运行时会沿等待关系追查环路。遇到必须破环的情况，系统先按实体 GUID 排序，同一实体内再按组件索引决定先后。被选作先行的组件可能拿到另一方处理本事件前的旧值。这层代价值得让玩法开发者记牢：哪怕多次运行总选出同一边先走，也不代表双方都读到了对方的新值；如果玩法确实需要联立求解，挑出固定胜者也替不了方程组。[24:45，先走的一方读到什么](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_247.vtt) · [25:21，稳定的选择依据](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_253.vtt)



<span id="为什么-c-能读回自己的修改a-暂时看不到" aria-hidden="true"></span>
## 为什么写完能立刻读回，旁人却暂不可见？

跨组件写入先进入待提交队列，等当前事件的所有组件都处理完毕再统一提交，这个边界比渲染帧更细。如果玩法脚本 C 刚给 B 写入新值，下一行又去读 B，直接查共享状态拿到的会是旧值；Viper 会先检查当前任务自己排队的写入，所以 C 能读回刚改的值。McEvoy 在现场问答里特意说明，这种提前查看只限于当前任务自己的队列。[27:18，何时提交跨组件写入](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_272.vtt) · [28:07，检查待写队列](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_280.vtt) · [59:25，查看范围的澄清](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_593.vtt)

拿灯光面板的假设例子来看效果：亮度组件先将自身更新为 4，旁边的指示器 A 读到 4；控制旋钮 C 随后把同一属性改写为 9 并立即读回，看到的是 9；直到本事件结束提交后，下一事件开始时公共状态才变成 9。此时若调试器只打印一个“当前亮度”，开发者容易误以为 A 出了错；更有助于排查的日志应记下读取方、事件以及写入是否已提交。上述数值为本站演算示例。

实体创建同样受制于这套可见性规则。生成方需要立刻配置新实体，其他组件却不能误读到初始化只做了一半的对象。Velan 的查询接口会识别调用者身份：已完成的实体可正常返回，正在创建中的实体只对创建它的组件提前可见。给全局实体列表加锁能保证并发访问安全，却回答不了“实体注册到哪一步才该对玩法可见”。[33:41，新实体的查询条件](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_336.vtt)

<span id="有了正确次序怎么少等几次" aria-hidden="true"></span>
## 调整队列顺序与用单一线程验证规则

调度器会记录某类组件处理某类事件时经常等待哪类组件。当确认 A 需要等 B 时，提高 A 的排序权重、降低 B 的排序权重，下次同类事件入队便按新顺序排列，从而形成更有可能减少等待的队列。现场问答明确指出，并非 B 类全部任务跑完才轮到 A 类任务开始，个别组件之间仍可能等待；若把优化改写成按类型做全局同步屏障，测出来的就是另一套机制的性能表现。[38:36，更新等待次序](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_385.vtt) · [57:05，入队次序与实际执行](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_570.vtt)



## UE 练习：先算出两个数，再考虑开线程

在引入多线程之前，不妨先用单线程算清数值。在一个普通 Actor 中将 A、B 初值设为 2 与 5，事件触发后双方各自读取对方，再把自己设为“读到的数加一”；本练习设定自身修改立即生效，且期间没有其他写入。在游戏线程上用蓝图或普通 C++ 就能复现不同读取约定下的结果。

<figure class="archive-figure">
  <img src="../../labs/archive-figures/knockout-event-order-zh.webp" width="900" height="570" loading="lazy" decoding="async" alt="A 先读得到最终值 6、7，B 先读得到 4、3，双方都读旧快照得到 6、3。">
  <figcaption>本站数值练习。前两行中，后处理的一方读到了已经改过的值。</figcaption>
</figure>

| 本次试验的读取约定 | A 的计算 | B 的计算 | 事件结束时（A，B） |
| --- | --- | --- | --- |
| 破环时选 A 先处理 | 旧 B 为 5，得到 6 | 新 A 为 6，得到 7 | （6，7） |
| 破环时选 B 先处理 | 新 B 为 3，得到 4 | 旧 A 为 2，得到 3 | （4，3） |
| 双方都读取事件前的快照 | 旧 B 为 5，得到 6 | 旧 A 为 2，得到 3 | （6，3） |

给 A、B 分配固定逻辑标识，从同一组初值重置后，分别按 A、B 与 B、A 的登记顺序组建组件列表。第一次故意按登记顺序执行，会得到前两种结果；第二次按较小逻辑标识选 A 先行，两个顺序列表都会算出（6，7）；最后一次让双方基于同一份只读输入计算并合并提交输出，两个列表都会得到（6，3）。这组实验用来隔离可见性约定，不能据此推断多线程任务系统的加速比。

保留第三行的原因在于延伸思考。McEvoy 在结尾提到，如果重来一次，他会考虑让跨组件读取默认采用上一模拟步的数据，这对不少玩法可能已经够用，表中的事件前快照正是这一简化思路的小型试验；若某条连锁机制必须在当前事件内立即传导，就会表现出不同结果，应在接口契约里写明依赖。团队的快照比较工具同样划定了验证边界：重演单步并定位差异字段，讲者说明当时仅承诺本机重演，跨硬件浮点逐位一致属于另一项工程目标。[43:57，重演比较工具](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_439.vtt) · [45:14，本机边界](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_451.vtt) · [51:13，讲者希望改的默认值](https://cdn-a.blazestreaming.com/out/v1/dd628213892e415e8952df94a6b0f533/38549d9a185b445888c6fbc2e2e792e9/496d526068474cb7b952fbe82870463b/cbf0efaa7e8742959383a02621409d7c/index_3_0_511.vtt)
