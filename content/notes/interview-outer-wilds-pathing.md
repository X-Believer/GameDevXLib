---
title: "《星际拓荒》的地下岔路，该告诉玩家多少？"
subtitle: "创意总监 Alex Beachum 用通往南极的一条路解释了探索设计的难题。对照学生原型，再用 UE 白盒测试玩家为何转弯。"
kind: "开发者访谈"
group: "开发者访谈"
year: "2016"
categories: ["design", "authors"]
keywords: ["Outer Wilds", "星际拓荒", "Mobius Digital", "Alex Beachum", "Loan Verneau", "好奇心", "探索", "关卡设计", "知识驱动", "地标", "路径引导", "碎空星", "Brittle Hollow", "白盒试玩"]
interviewees: ["Alex Beachum"]
status: "访谈全文精读"
sources:
  - label: "Mobius Digital · The Intentionality of Wandering（完整七问）"
    url: "https://www.mobiusdigitalgames.com/news/the-intentionality-of-wandering"
  - label: "Alex Beachum · 2013 年 USC 硕士论文（原文 PDF 镜像）"
    url: "https://sbekumod.github.io/Assets/OWtesi.pdf"
related: ["design-blockout-playtest", "gdc-2008-portal", "gdc-2012-decisions"]
---

星球上有两条岔路，一条能望见远处的塔，另一条通进山腹。玩家挑了山洞，可能是想知道山里有什么，也可能只是根本没看见塔。两次选择在路线热图上是同一根线，设计师该怎样辨认它们？2016 年 8 月 18 日，Mobius Digital 在《星际拓荒》制作期间就这个问题采访了创意总监 Alex Beachum。本文读完工作室刊出的七组问答，并用他 2013 年论文中关于线索网络和早期教程的两节作对照。[工作室原访](https://www.mobiusdigitalgames.com/news/the-intentionality-of-wandering) · [论文原文 PDF 镜像](https://sbekumod.github.io/Assets/OWtesi.pdf)

## 一条路可以透露方向，把发现留给终点

团队已经把太阳系划成一处处值得调查的地点，问题出在两处地点之间。星球半径小，地平线很快就挡住远处的地标。到了地下，连靠抬头看一眼来选方向都困难。试玩者仍然在走，却常常在岔路口随手选一边。在这种地方继续增加景点，玩家也得走完一段路才知道刚才选了什么。团队开始给地下道路添沿途记号，并尝试含蓄的提示，让人抵达之前就有一点判断依据。[原访第 1、2 问](https://www.mobiusdigitalgames.com/news/the-intentionality-of-wandering#:~:text=So%20we%20decided%20to%20telegraph%20where%20paths%20lead)

Beachum 比较了两种写法。一种说这条路通往南部天文台，另一种只说它通往南极。前者给想调查天文台的人一个行动理由，仍留着设施的外观和内部情况供人发现。后者让已经听过南极传闻的人把两件事连起来，第一次听说南极的人却可能只得到一个方位。他把它们当作制作中的取舍。做白盒时，值得先想一想，**玩家站在这个岔口，凭此前可能见过的哪件事，会对其中一边格外感兴趣？** 如果理由来自玩家尚未获得的消息，这条提示就该用第一次到达的存档再试一次。[原访第 3 问](https://www.mobiusdigitalgames.com/news/the-intentionality-of-wandering#:~:text=This%20path%20goes%20to%20the%20Southern%20Observatory)

## 知识可以开一条路，任务顺序也可以掩盖它

Beachum 的学生原型把四项重大谜团和分布在各星球的调查点织成网络。论文中的设计为每一项谜团安排三个分处不同行星的调查点，分别教给玩家关于环境运作的一部分知识。环境规则一开始就生效。理解了它的人可以当场尝试，甚至可能在集齐线索前偶然抵达。这里的“三个”属于 2013 年原型设计。2016 年受访时，他讨论的是如何把这种跨星球的推理带到眼前的一个路口。[论文《A Web of Curiosities》，第 9–11 页](https://sbekumod.github.io/Assets/OWtesi.pdf#page=9) · [原访第 2 问](https://www.mobiusdigitalgames.com/news/the-intentionality-of-wandering#:~:text=bring%20that%20clue%20structure)

同一篇论文还保留了一次失败。第一版开场要求玩家按顺序做完十件事才准升空。其中包括目击异物坠落、用探测器拍照，再拿照片换喷气背包。许多测试者进村后就把坠落的异物忘了，因为村子对他们也同样陌生。多数人最后问起下一步该做什么。试想只把坠落特效加亮，可能会有更多人记住“那里掉了个东西”，仍然解释不了为什么要亲自回来调查。评审教程时，可以先看玩家能否用探测器拍指定目标，之后再观察他是否会主动拿它去查一个未知地点。[论文《A Flawed Introduction》，第 17–20 页](https://sbekumod.github.io/Assets/OWtesi.pdf#page=17)

## 路断了以后，还能读懂这颗星球吗？

碎空星（Brittle Hollow）的早期路线就会随星体崩解而断裂。正式制作时，团队先整理初始路线，再逐段推演断裂之后人还能怎么走。评审这个案例时，可以在同一机位拍两张图。第一张拍完整时的岔口，第二张拍断裂之后。两张图都标出玩家能看到的目的地、脚下还能走通的路，以及可以返回观察的位置。这样才检查得到“目的地还看得见，通往它的那座桥却已消失”这种单张平面图难以表达的情况。[原访第 4 问](https://www.mobiusdigitalgames.com/news/the-intentionality-of-wandering#:~:text=Like%20the%20original%20Brittle%20Hollow)

设计师之间也需要这样的具体对象。Beachum 和 Loan Verneau 会从同一块白板开始，再来回接手彼此的方案。谈到有哪些事想重做时，Beachum 想起最初只用于拍照的探测器。若早知道它后来会有哪些用途，他会重新考虑部分行星的环境和危险。与此同时，最适合用探测器调查的星球，和随时间变化最有趣的星球，并不完全重合。最后一问里，他期待让测试者自行游历整个太阳系，观察人先去了哪里、注意到了什么、会不会跟线索走。这是当时准备开展的测试。[原访第 5–7 问](https://www.mobiusdigitalgames.com/news/the-intentionality-of-wandering#:~:text=We%20always%20start%20together%20on%20the%20whiteboard)

## 在 UE 白盒里，让玩家从两个方向进洞

以下是为这个问题设计的独立练习。做一个潮汐观测站，只放一处岔口、一间泵房和一条退水时能穿过的低廊。泵房玻璃窗外能看见水位起落。观察过这里，玩家便有理由在低廊附近等一会儿。低廊始终遵照水位开放，跳过泵房的人也能碰巧走通。这样可以单独检验一条知识能否改变选路。

1. **做出两版岔口。** 用方块和一个循环变化的水面搭好场景。A 版两条支路只标方向。B 版只改从岔口看向泵房的视线，让玩家能看见玻璃窗上的水位刻度。两版使用同一轮潮汐和通行条件。
2. **分开首次与再次到访。** 让新测试者分别从码头、泵房两个起点进入，各人只体验一个版本。前者还没见过潮汐规律，后者有机会带着规律回来。途中保持安静，收下首次选路和抵达时的水位，结束后回放转弯前的画面，请测试者指出当时看到什么、原本打算去哪儿。
3. **按原因改下一版。** 若看过泵房的人能预判退水，却始终没发现低廊，先调低廊入口的视线。若人人都盯住刻度，却没人把它和通行联系起来，先让窗外能同时看见下降的水面与逐渐露出的通道。若有人纯靠碰巧退水就走通，记下他第二次能否说准何时可以重走。同一次“通关”在这三种情况下指向不同的修改。

**面试追问**　如果半数人明白泵房通往哪里，却主动挑了另一条路，还需要加强引导吗？先请他们复述自己正在调查的问题，再核对这个选择能否推进它。如果可以，这个岔口已经给出了有意义的选择。若多数人的理由仍是“两个洞口看起来一样”，下一轮才应优先调整他们转弯前能看见的信息。
