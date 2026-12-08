---
title: "《Baba Is You》怎样从一排相连的字块里读出两条规则？"
subtitle: "跟 Arvi Teikari 手拆一次失败的断句，看条件词、字母和关卡编辑器怎样改变推箱子游戏的设计成本。"
kind: "GDC 精读"
group: "GDC 2020"
year: "2020"
categories: ["gdc", "design"]
keywords: ["Baba Is You", "巴巴是你", "Arvi Teikari", "Hempuli", "推箱子", "谜题设计", "规则解析", "条件词", "Lua", "关卡编辑器", "Game Jam"]
speakers: ["Arvi Teikari"]
status: "全场转录精读"
related: ["gdc-2020", "gdc-2008-portal", "gdc-2012-decisions"]
sources:
  - label: "GDC Vault · 场次、讲者与录像"
    url: "https://gdcvault.com/play/1026628/Reading-the-Rules-of-Baba"
  - label: "GDC · 可按时间跳转的完整录像"
    url: "https://www.youtube.com/watch?v=Jf5O8S5GiOo"
  - label: "GDC · Arvi Teikari 的 23 页讲义"
    url: "https://media.gdcvault.com/gdc2020/presentations/Reading%20the%20rules_Teikari_Arvi.pdf"
  - label: "对应同一录像的英语机器转录"
    url: "https://dklassic.github.io/GDC-transcript/?v=Jf5O8S5GiOo"
---

本文依据 Hempuli 的 Arvi Teikari 在 GDC 2020 远程发表的演讲《Reading the Rules of 'Baba Is You'》整理，通读了录像自 00:07 自我介绍至 1:03:37 致谢的英语机器字轨，并对照 23 页讲义核实画面中的字块排列，后半部分也涉及游戏中的字母机制。[大会场次](https://gdcvault.com/play/1026628/Reading-the-Rules-of-Baba) · [英语字轨](https://dklassic.github.io/GDC-transcript/?v=Jf5O8S5GiOo) · [讲义](https://media.gdcvault.com/gdc2020/presentations/Reading%20the%20rules_Teikari_Arvi.pdf)

<span id="墙挡住了旗子可以试着移动墙这个词" aria-hidden="true"></span>

## 从可见规则入手：拆解阻挡与更换受控对象

2017 年 Nordic Game Jam 的主题让 Teikari 联想到逻辑中的否定。他最初设想冰接触岩浆会融化，玩家可通过字块否定这一性质；制作原型时，他进一步把岩浆的热与冰的可熔也写成能摆放的规则，让玩家一开始就能看到哪些词在解释眼前的现象，并尝试移动其中一个词观察现象是否消失。[录像 07:55 起](https://www.youtube.com/watch?v=Jf5O8S5GiOo&t=475s) · [讲义第 5 页](https://media.gdcvault.com/gdc2020/presentations/Reading%20the%20rules_Teikari_Arvi.pdf#page=5)

在演示场景中，一圈墙围住了旗子。打散赋予墙阻挡性质的字块，角色就可以穿过；如果这条规则碰不到，也可以把代表玩家控制权的词接给墙，让墙在保留阻挡性质的同时由玩家控制移动并接触旗子。两种解法最终都让玩家控制的物体接触到具有胜利性质的物体，因此在设计此类关卡时，先写清“谁需要和谁接触”，有助于解释为何更换可控对象同样成立。[录像 11:46–15:15](https://www.youtube.com/watch?v=Jf5O8S5GiOo&t=706s) · [讲义第 6–7 页](https://media.gdcvault.com/gdc2020/presentations/Reading%20the%20rules_Teikari_Arvi.pdf#page=6)

<span id="两句话挨在一起第二句话的开头去了哪里" aria-hidden="true"></span>

## 相邻字块与规则冲突：三轮扫描与否定优先

物体和字块共同占据网格，字块在推动后可能排成行、交叉，或只剩半句，而程序仍需从新排列中找出规则，回答眼前那块石头能不能推。Teikari 在讲义第 12 至 14 页将这一过程拆分为三轮检查。[录像 23:08–32:41](https://www.youtube.com/watch?v=Jf5O8S5GiOo&t=1388s) · [讲义第 12–14 页](https://media.gdcvault.com/gdc2020/presentations/Reading%20the%20rules_Teikari_Arvi.pdf#page=12)

| 检查 | 要保留什么 | 讲者的例子说明了什么 |
| --- | --- | --- |
| 空间上连起来了吗 | 从可能的句首向右或向下读连续字块。基本规则至少三个词，短于三个词的线段可以剔除。 | 两条三词句子贴在一起，会先得到一条较长的候选。此时还不需要理解每个词。 |
| 词类接得上吗 | 按物体词、动词、性质词等检查能构成句子的前段。 | 表示玩家控制的性质词后面接石头，旧句在这里结束。石头仍有资格作为新句的开头，后面若是“是、可推”，第二条规则便有了着落。 |
| 这个动词接受这个词吗 | 检查具体动词可以和哪些后项组合，再把有效结果加入规则表。 | `Flag Has Win` 的词类顺序过关，具体动词却需要一个物体作后项。把末词换为代表角色的物体词，这一关才能通过。 |

这组例子可用于检视解谜反馈。如果程序忽略第二句，玩家可能看到角色能移动、石头却推不动，即便两组字明明都对齐了；此时仅补充“石头可以推”的教学提示并不能解释现象，需要先检查“石头”是否被重新当作句首处理，再看解析出的规则是否进入石头的查询表，从而把问题定位到具体环节。[录像 29:23 起](https://www.youtube.com/watch?v=Jf5O8S5GiOo&t=1763s)

即使两条语句都合法，也不一定同时生效。讲者举例，棋盘上一句赋予角色控制权，另一句明确否定该控制；解析完成后，否定句优先，使肯定句失效。若改用“先找到哪句就用哪句”，只移动一句话在棋盘上的位置就可能颠倒结果，而否定优先的设计让玩家能从词义推理，并通过失效标记印证判断。[录像 33:24–35:10](https://www.youtube.com/watch?v=Jf5O8S5GiOo&t=2004s) · [讲义第 15 页](https://media.gdcvault.com/gdc2020/presentations/Reading%20the%20rules_Teikari_Arvi.pdf#page=15)

<span id="为什么且有时能拆开有时必须留在一起" aria-hidden="true"></span>

## 条件组合与规则结构：从 Lua 表布局到三段式表示

将“角色和石头都由玩家控制”拆成两条简单规则各自查询通常可行，但“角色同时站在草和花上才受控”若拆成“站在草上就受控”和“站在花上就受控”，就会改变谜题，只站在草上的角色也会被放行。为容纳这类条件，Teikari 一度按棋盘词序存放 Lua 表，普通句与条件句分别采用三项和五项布局，调用者读取动词前必须先判断布局，再决定取第二项还是第四项。[录像 37:50–45:29](https://www.youtube.com/watch?v=Jf5O8S5GiOo&t=2270s) · [讲义第 17 页](https://media.gdcvault.com/gdc2020/presentations/Reading%20the%20rules_Teikari_Arvi.pdf#page=17)

随后他把一条规则拆成三部分：基本关系保留物体、动词和后项；条件另存为列表，每个条件拥有各自的参数表，使“同格有草与花”和“不与其他东西同格”可分别容纳两个参数与零个参数；此外还保存组成规则的棋盘字块 ID，以便规则激活时确定应为哪些具体字块变色或添加粒子。对关卡设计师而言，这些引用让内部规则的生效能被玩家亲眼验证。[录像 46:00–50:06](https://www.youtube.com/watch?v=Jf5O8S5GiOo&t=2760s) · [讲义第 18–19 页](https://media.gdcvault.com/gdc2020/presentations/Reading%20the%20rules_Teikari_Arvi.pdf#page=18)

<span id="一个好玩的新词会扩大哪些承诺" aria-hidden="true"></span>

## 字母词块与创作边界：多重读法与编辑器考量

字母机制使同一串字块可能存在多种合法读法。讲者举出四个字母拼成 WALL 的例子，其中后三个字母也能组成 ALL，若这一排接上阻挡性质，实现上就需要兼顾每种读法；Teikari 之所以愿意承担这部分实现成本，是因为允许玩家拆解并重组词块本身，恰好延伸了游戏的核心主题。至于能把整句话挂到另一句话后面的 IF，他在演讲时作了另一项取舍：既有前缀、位置条件和朝向还可能出现在条件两侧，使组合数量远超增加一个新按钮。[录像 52:47–55:14](https://www.youtube.com/watch?v=Jf5O8S5GiOo&t=3167s) · [录像 1:01:29 起](https://www.youtube.com/watch?v=Jf5O8S5GiOo&t=3689s)

这一取舍还与关卡创作者是谁有关。自主设计谜题时，创作者可以控制出现哪些字块以及玩家能从哪些位置接触它们；演讲时他正在制作关卡编辑器，当把这些工具交给玩家后，作者自己规避的组合也可能出现在他人分享的关卡中。这里讨论的是他在 2020 年面对的设计边界，不能据此断言后续版本支持哪些词。[录像 57:31–1:01:29](https://www.youtube.com/watch?v=Jf5O8S5GiOo&t=3451s) · [讲义第 22 页](https://media.gdcvault.com/gdc2020/presentations/Reading%20the%20rules_Teikari_Arvi.pdf#page=22)

<span id="在白盒里让一次移动暴露一处错误" aria-hidden="true"></span>

## 网格白盒练习：用一次推动定位规则与高亮问题

下面是本站自拟的纸面或 UE 网格练习，仅使用玩家控制与可推两种性质、两个普通物体和可移动字块。每次推动字块后记录识别出的句子，再由另一名观察者预测下一次移动的结果。

1. 将“石头、是、可推”与“旗子、是、玩家”排入连续六格，写出两条生效规则及各自用到的三块字，随后移走第二句的动词，检查第一句是否仍可独立生效。
2. 增加一种条件，要求可控物体必须同时与两种指定地物同格，并在三个测试格分别放置仅第一种、仅第二种和两种都放，预期仅第三格触发控制；若三个格都能触发，应回查条件参数的分组。
3. 将基本规则与条件恢复原位并抄下当前应高亮的字块；若规则效果已变而高亮仍停留在上一次的字块，需检查生效记录指向棋盘上的哪个实例。借助这三组记录向面试官说明，流程在哪一步从空间布局转化为可验证的玩法。
