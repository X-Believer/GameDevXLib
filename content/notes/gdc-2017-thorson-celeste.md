---
title: "《蔚蓝》怎样允许玩家走不同的路，又保留每一关的难点？"
subtitle: "Maddy Thorson 用会下坠的平台、可选教学支路和梦境追逐，解释一间房的动作怎样接上整章的情绪。"
year: "2017"
kind: "GDC 精读"
group: "GDC 2017"
categories: ["gdc","design"]
speakers: ["Maddy Thorson"]
keywords: ["蔚蓝","Celeste","关卡设计","试玩","隐式教学","安全区","平台跳跃"]
status: "全场转录精读"
sources: [{"label":"GDC Vault · 场次与讲者","url":"https://gdcvault.com/play/1024307/Level-Design-Workshop-Designing-Celeste"},{"label":"GDC 官方 · 演讲录像","url":"https://www.youtube.com/watch?v=4RlpMhBKNr0"},{"label":"公开英文机器转录","url":"https://dklassic.github.io/GDC-transcript/?v=4RlpMhBKNr0"},{"label":"Maddy Thorson · Celeste & Forgiveness","url":"https://www.maddymakesgames.com/articles/celeste_and_forgiveness/index.html"}]
related: ["tga-2018-celeste","gdc-2017-menzel-level-pacing"]
---

在《蔚蓝》（Celeste）的一个房间里，玛德琳向一块悬空平台冲刺并伸手抓住边缘，平台随即开始下坠。此时如果起跳太早，她会直接撞上头顶的尖刺；如果等得太久，她又会跟着平台一起掉出屏幕。在 GDC 2017 的《蔚蓝》工作坊中，Maddy Thorson 用这间小房解释了关卡设计的取舍：哪些部分值得让玩家多试几次，哪些部分又应该留出空间，让他们按自己的路数通过。本文基于官方场次记录与从开场至 31:23 问答结束的公开英文机器转录整理，并参考讲者后续发布的移动手感笔记作为补充。[官方录像](https://www.youtube.com/watch?v=4RlpMhBKNr0) · [公开转录](https://dklassic.github.io/GDC-transcript/?v=4RlpMhBKNr0)

<span id="给玩家多个方式接近把难度留给那一次起跳" aria-hidden="true"></span>

## 收紧关键起跳窗口，放宽接近角度

回溯这间房的版本历史，最早的草稿里平台上方并没有那两枚尖刺。 加上尖刺之后，玩家在抓着平台下坠时必须耐心等待真正的起跳窗口；与此同时，团队特意把平台做高，让玩家可以从更多不同的冲刺角度接近并抓住它。 [06:43，下坠平台的迭代](https://www.youtube.com/watch?v=4RlpMhBKNr0&t=403s)

随后的试玩暴露出一个新问题：不少玩家总想跳过第一块平台，直接跳向第二块。那条路线看起来够得着，但玩家实际抓住第二块平台下坠后却无处可走。团队随后调整了尖刺的位置，让玩家在第一次试跳时就能立刻看清这条路走不通。在工作坊的后续演示中，Thorson 也展示了专门为熟练玩家保留的高难捷径。这两种设计思路并行不悖，其核心前提是确保初次到达的玩家能够辨认出常规路线，同时为反复游玩的熟练玩家留出自由发挥的空间。[10:28，速通捷径](https://www.youtube.com/watch?v=4RlpMhBKNr0&t=628s)

<span id="一次喘息能改变整间房的节奏" aria-hidden="true"></span>

## 用不同程度的安全感控制单房与章节节奏

不同的落脚点提供了截然不同的安全感，Thorson 借此精细控制着每个房间的呼吸节奏：

* **坚实地面：** 可以同时恢复冲刺次数与抓墙体力，提供完整的安全歇脚点。
* **普通墙壁：** 允许玩家暂作停留，但抓墙体力一旦耗尽，人就会往下掉。
* **会碎的地面：** 虽然允许恢复资源，却很快会坍塌，逼迫你立刻继续前进。 [12:32，安全感与节奏](https://www.youtube.com/watch?v=4RlpMhBKNr0&t=752s)

这种张弛有度的节奏控制同样延伸到了整章的编排上。例如在梦境追逐桥段中，关卡从较慢的探索与自由挥洒新移动能力的爽快感起步，逐步过渡到被追赶的持续高压状态，最后再通过一段几乎没有死亡风险的路段让玩家平复下来。[21:05，梦境章节](https://www.youtube.com/watch?v=4RlpMhBKNr0&t=1265s) 针对长关卡容易导致玩家反复重打前半段的问题，工作坊的问答环节还探讨了几种缓解方案：缩短开场等待时间、让部分收集品的进度跨失败保留，以及为重玩同一段路的玩家留下更快的行进路线。[29:52，问答](https://www.youtube.com/watch?v=4RlpMhBKNr0&t=1792s)

<span id="把教学做成走得回来的支路" aria-hidden="true"></span>

## 把机制教学做成走得回来的支路

在另一处测试中，一个必须借用移动平台动量才能跨越的缺口卡住了许多试玩者。团队在主路左侧增加了一条支路，用两间房的篇幅引导玩家学会这项操作，然后再把人送回缺口原处。[23:50，通过关卡教动量](https://www.youtube.com/watch?v=4RlpMhBKNr0&t=1430s) 已经看懂平台机制的玩家可以直接从主路通过，而卡住的玩家则能在相对安全的环境里弄清楚动作要领。

如果开发者在自己的灰盒测试中遇到类似问题，可以先记录下玩家在缺口前第一次停留以及第一次失败的具体位置，再对比加入教学支路前后的重复失败次数。倘若测试显示大多数玩家已经找到了正确的路线，只是总在按键时机上差了几帧，那么可以尝试引入讲者在另一篇文章中提到的输入缓冲（input buffering）或宽容窗口（grace windows）。教学支路解决的是玩家还没理解规则的问题，而宽容窗口处理的则是玩家理解规则之后的执行误差。[Celeste & Forgiveness](https://www.maddymakesgames.com/articles/celeste_and_forgiveness/index.html)
