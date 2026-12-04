---
title: "《雨世界》怎样让人看见一只生物正在努力爬上去？"
subtitle: "跟着 Daddy Long Legs 从一个圆点长出触手，区分 AI 想去哪里、身体靠什么移动，以及哪些细节只负责让它看起来有重量。"
year: "2016"
kind: "GDC 精读"
group: "GDC 2016"
categories: ["gdc","design"]
speakers: ["Joar Jakobsson","James Therrien"]
keywords: ["Rain World","程序化动画","抓点","接触","离屏模拟","行为可读性","Daddy Long Legs"]
status: "全场转录精读"
sources: [{"label":"GDC 官方 · 讲演录像","url":"https://www.youtube.com/watch?v=sVntwsrjNe4"},{"label":"GDC Vault · 场次与讲者","url":"https://www.gdcvault.com/play/1023475/Animation-Bootcamp-Rainworld-Animation"},{"label":"对应公开录像的英语机器转录","url":"https://dklassic.github.io/GDC-transcript/?v=sVntwsrjNe4"}]
related: ["gdc-2016","gdc-2015-foddy-physics"]
---

一只生物在墙边攀爬，几条腿向前够，另外几条还挂在原处。它稍微坠了一下，你几乎能猜到它刚失去了支撑。《雨世界》的两位讲者从这个观察出发，拆出一个很实用的问题：什么信息必须真的参与运动，什么细节只需要让人看懂运动？

**阅读材料。** 本文对照 GDC 2016 Animation Bootcamp 的官方录像和对应的 489 条英语机器转录，覆盖 00:02 至 29:09，包括结尾关于物理实现的问答。讲者姓名按 GDC 场次记录核对。[官方场次](https://www.gdcvault.com/play/1023475/Animation-Bootcamp-Rainworld-Animation) · [完整转录](https://dklassic.github.io/GDC-transcript/?v=sVntwsrjNe4)

《雨世界》里，玩家操纵蛞蝓猫在废墟与管道间觅食并躲开危险生物。演讲展示的 Daddy Long Legs 是一种伸出许多触手攀向目标的生物。它不是玩家可以直接下令的肢体。看演示时先辨认中央身体、真正碰到墙的几条触手和随曲线晃动的视觉细节，就能跟上讲者为什么要给它们分配不同工作。[大会场次](https://www.gdcvault.com/play/1023475/Animation-Bootcamp-Rainworld-Animation)

## 为什么离开镜头的触手还能继续活动？

讲者先把一根触手拆成几层。地形路径告诉它应当绕过墙；少量物理点描述实际所在的位置，相邻点过远或过近时受到距离约束；画面上额外的弯曲和垂挂细节沿着这些状态生成。从物理到外观是单向依赖。一个装饰小须可以摆得很漂亮，又不会意外把负责抓取的主触手拉偏。这个约定还允许镜头移开后省去相应的外观更新，生物与地形的交互依然有依据。[08:00 起，模拟与外观的对照](https://www.youtube.com/watch?v=sVntwsrjNe4&t=480s)

## 一条腿要记住三个位置

讲到 Daddy Long Legs 时，两位讲者把脚尖的去向拆成三处。**理想点**由姿态推算，可能落在空中；系统每帧会抽查附近一处，碰到抓得牢、得分又更高的位置，就更新**候选点**。脚真正伸出去对准的是第三处，**已选目标**。抓稳后，它会在那里撑到身体移远，才松手并采用新的候选。若候选每改善一点就立刻接管脚尖，脚会来回改道，人也很难看出它何时撑住身体。 [17:00 起，从理想点到实际抓点](https://www.youtube.com/watch?v=sVntwsrjNe4&t=1020s)

<figure class="archive-figure">
  <img src="../../labs/archive-figures/rain-world-grip-zh.webp" width="900" height="570" loading="lazy" decoding="async" alt="腿保持已有抓点时，旁边仍能标出新候选。身体前移后，腿松开旧抓点并转向新目标。">
  <figcaption>依据讲者的三点示意绘制。注意左图的候选已经出现，脚仍然抓在旧位置。</figcaption>
</figure>

身体的重量感也有可读的原因。讲者按接触地形的触手数量调节身体受重力和向目标运动的程度。没有支撑就下落，抓得多时移动更有效率。成品叠上平滑曲线和多余的小触手，底下仍是同一组支撑关系。对玩家来说，看到接触减少、紧接着看到身体下坠，就足以把这两个动作联系起来。[21:00 起，接触数量与运动](https://www.youtube.com/watch?v=sVntwsrjNe4&t=1260s)

可利用一次失手理解三种位置。探到更好的候选并不表示现在必须松开已经承重的那条腿。只有身体走够远，老抓点才变成需要主动放掉的约束。回看演示时，先追一条腿释放的时刻，再看身体有没有因为短时少一个接触而下落。

## 先画调试点，再画皮肤

在自己的 UE 灰盒里可以只用一个圆球和两条线。在同一段墙上分别显示理想点、候选点和已锁定点，让身体缓慢向上移动。先关掉装饰，观察候选变好时已锁定点是否仍然稳定；再让两条线先后脱离墙面，观察下坠有没有跟着发生。最后才开启平滑和尾端摆动，对比开关前后身体经过的路径。这是本站建议的验证顺序。如果仅仅切换外观就改变了路线，先检查数据依赖，再调触手的弹性。
