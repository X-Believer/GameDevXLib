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

## 为什么离开镜头的触手还能继续活动？

讲者先把一根触手拆成几层。地形路径告诉它应当绕过墙；少量物理点描述实际所在的位置，相邻点过远或过近时受到距离约束；画面上额外的弯曲和垂挂细节沿着这些状态生成。从物理到外观是单向依赖。一个装饰小须可以摆得很漂亮，又不会意外把负责抓取的主触手拉偏。这个约定还允许镜头移开后省去相应的外观更新，生物与地形的交互依然有依据。[08:00 起，模拟与外观的对照](https://www.youtube.com/watch?v=sVntwsrjNe4&t=480s)

## 一条腿要记住三个位置

进入 Daddy Long Legs 的分步演示后，讲者把“脚应该放哪里”拆成三个点。第一点是理想位置，可能落在空气中。第二点是持续搜索的候选位置：每帧抽查附近一个位置，能抓住地形且评分更好时就替换候选。第三点是这次伸腿真正要去的目标。肢体抓稳之后暂时保持，等身体前进、它被拖在后面才释放并采用新的候选。若把搜索结果直接接到脚尖上，哪怕候选只改善一点点，脚也会来回改道，玩家就看不出“抓住”发生在哪一刻。[17:00 起，从理想点到实际抓点](https://www.youtube.com/watch?v=sVntwsrjNe4&t=1020s)

身体的重量感也有可读的原因。讲者按接触地形的触手数量调节身体受重力和向目标运动的程度。没有支撑就下落，抓得多时移动更有效率。成品叠上平滑曲线和多余的小触手，底下仍是同一组支撑关系。对玩家来说，看到接触减少、紧接着看到身体下坠，就足以把这两个动作联系起来。[21:00 起，接触数量与运动](https://www.youtube.com/watch?v=sVntwsrjNe4&t=1260s)

## 先画调试点，再画皮肤

在自己的 UE 灰盒里可以只用一个圆球和两条线。在同一段墙上分别显示理想点、候选点和已锁定点，让身体缓慢向上移动。先关掉装饰，观察候选变好时已锁定点是否仍然稳定；再让两条线先后脱离墙面，观察下坠有没有跟着发生。最后才开启平滑和尾端摆动，对比开关前后身体经过的路径。这是本站建议的验证顺序。如果仅仅切换外观就改变了路线，先检查数据依赖，再调触手的弹性。
