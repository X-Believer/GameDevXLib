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

**阅读依据**　《Reading the Rules of 'Baba Is You'》是 GDC 2020 的远程演讲，由 Hempuli 的 Arvi Teikari 主讲。本文通读了对应 GDC 录像的英语机器字轨，从 00:07 的自我介绍到 1:03:37 的致谢，并对照 23 页讲义核实画面里的字块排列。后半段涉及游戏里的字母机制。[大会场次](https://gdcvault.com/play/1026628/Reading-the-Rules-of-Baba) · [英语字轨](https://dklassic.github.io/GDC-transcript/?v=Jf5O8S5GiOo) · [讲义](https://media.gdcvault.com/gdc2020/presentations/Reading%20the%20rules_Teikari_Arvi.pdf)

## 墙挡住了旗子，可以试着移动“墙”这个词

2017 年 Nordic Game Jam 的主题让 Teikari 想到逻辑里的否定。他最先设想冰碰到岩浆会化，玩家可以用字块否定冰的这个性质。做原型时他多走了一步，把岩浆的热和冰的可熔也写成能摆放的规则。这样，玩家一开始就能看见哪几个字在解释眼前的现象，也能试着动其中一个字，再观察现象是否消失。[录像 07:55 起](https://www.youtube.com/watch?v=Jf5O8S5GiOo&t=475s) · [讲义第 5 页](https://media.gdcvault.com/gdc2020/presentations/Reading%20the%20rules_Teikari_Arvi.pdf#page=5)

他接着演示一圈围住旗子的墙。打散赋予墙阻挡性质的字块，角色便能穿过去。如果这条规则碰不到，还有另一种解题思路。把代表玩家控制权的词接给墙，保留墙的阻挡性质，让墙自己移动、碰到旗子。两种做法都让玩家控制的物体接触到了具有胜利性质的物体。设计这样的关卡，先写清楚“谁需要和谁接触”，就能解释为何更换可控对象也算解题。[录像 11:46–15:15](https://www.youtube.com/watch?v=Jf5O8S5GiOo&t=706s) · [讲义第 6–7 页](https://media.gdcvault.com/gdc2020/presentations/Reading%20the%20rules_Teikari_Arvi.pdf#page=6)

## 两句话挨在一起，第二句话的开头去了哪里？

物体和字块都占着格子，字块可以排成行，也可以交叉或只剩半句。玩家推完一个字，程序得从新的排列里找到规则，再回答眼前那块石头能不能推。Teikari 在讲义第 12 至 14 页把这个过程拆成三轮检查。 [录像 23:08–32:41](https://www.youtube.com/watch?v=Jf5O8S5GiOo&t=1388s) · [讲义第 12–14 页](https://media.gdcvault.com/gdc2020/presentations/Reading%20the%20rules_Teikari_Arvi.pdf#page=12)

| 检查 | 要保留什么 | 讲者的例子说明了什么 |
| --- | --- | --- |
| 空间上连起来了吗 | 从可能的句首向右或向下读连续字块。基本规则至少三个词，短于三个词的线段可以剔除。 | 两条三词句子贴在一起，会先得到一条较长的候选。此时还不需要理解每个词。 |
| 词类接得上吗 | 按物体词、动词、性质词等检查能构成句子的前段。 | 表示玩家控制的性质词后面接石头，旧句在这里结束。石头仍有资格作为新句的开头，后面若是“是、可推”，第二条规则便有了着落。 |
| 这个动词接受这个词吗 | 检查具体动词可以和哪些后项组合，再把有效结果加入规则表。 | `Flag Has Win` 的词类顺序过关，具体动词却需要一个物体作后项。把末词换为代表角色的物体词，这一关才能通过。 |

这组例子值得拿来评审解谜反馈。如果程序忽略第二句，玩家会看到角色能够移动、石头却推不动，两组字又明明都对齐了。继续补一条“石头可以推”的教学提示并不能解释这个现象。先看石头这个字有没有被重新当作句首处理，再看通过解析的规则有没有进入石头的查询表，就能把问题定位到一次具体的处理。[录像 29:23 起](https://www.youtube.com/watch?v=Jf5O8S5GiOo&t=1763s)

即使两句都合法，也不一定能同时生效。讲者举例，棋盘上一句把控制权给角色，另一句明确否定这项控制。解析完毕后，否定句优先，让肯定句失效。如果改用“先找到哪句就用哪句”，只搬动一句话在棋盘上的位置就可能颠倒结果。前一种设计让玩家能从词义推理，并能从失效标记确认自己的判断。[录像 33:24–35:10](https://www.youtube.com/watch?v=Jf5O8S5GiOo&t=2004s) · [讲义第 15 页](https://media.gdcvault.com/gdc2020/presentations/Reading%20the%20rules_Teikari_Arvi.pdf#page=15)

## 为什么“且”有时能拆开，有时必须留在一起？

把“角色和石头都由玩家控制”拆成两条简单规则，各自查询就行。可如果一句话规定“角色同时站在草和花上才受控”，拆成“站在草上就受控”和“站在花上就受控”会改变谜题。只站在草上的角色也会被放行。为了接纳这种条件，Teikari 一度按棋盘上的词序存 Lua 表，普通句和条件句分别使用三项和五项布局。同样想读动词，调用者要先判断布局，再决定取第二项还是第四项。[录像 37:50–45:29](https://www.youtube.com/watch?v=Jf5O8S5GiOo&t=2270s) · [讲义第 17 页](https://media.gdcvault.com/gdc2020/presentations/Reading%20the%20rules_Teikari_Arvi.pdf#page=17)

后来他把一条规则分成三个部分。基本关系保留物体、动词和后项。条件另存为列表，每个条件有自己的参数表，所以“同格有草与花”和“不与其他东西同格”可以分别容纳两个参数和零个参数。最后还保存组成这条规则的棋盘字块 ID，规则激活时，游戏才知道应给哪几个具体字块变色或加粒子。对关卡设计师而言，这些引用使一条内部规则的生效可以被玩家亲眼验证。[录像 46:00–50:06](https://www.youtube.com/watch?v=Jf5O8S5GiOo&t=2760s) · [讲义第 18–19 页](https://media.gdcvault.com/gdc2020/presentations/Reading%20the%20rules_Teikari_Arvi.pdf#page=18)

## 一个好玩的新词，会扩大哪些承诺？

字母机制让同一串字可以有几种合法读法。讲者举出四个字母拼成 WALL 的情形，后三个字母也能组成 ALL。把这一排接给阻挡性质，两种解读都应被考虑。作者愿意负担这笔实现成本，因为玩家连词本身都能拆开重组，正好延伸了游戏的主题。对于能把一整句话挂到另一句话后面的 IF，他在演讲时作了另一项取舍。已有的前缀、位置条件和朝向还能出现在条件两侧，让这个词带来的组合数远超一个新按钮。[录像 52:47–55:14](https://www.youtube.com/watch?v=Jf5O8S5GiOo&t=3167s) · [录像 1:01:29 起](https://www.youtube.com/watch?v=Jf5O8S5GiOo&t=3689s)

这一取舍还取决于谁在制作关卡。自己设计谜题时，可以控制会出现哪些字、玩家从哪些位置能碰到它们。演讲时他正在做关卡编辑器。把这些工具交给玩家后，作者自己避开的组合也会出现在别人分享的关卡里。这里讨论的是他在 2020 年面对的设计边界，不能据此断言后来版本支持哪些词。[录像 57:31–1:01:29](https://www.youtube.com/watch?v=Jf5O8S5GiOo&t=3451s) · [讲义第 22 页](https://media.gdcvault.com/gdc2020/presentations/Reading%20the%20rules_Teikari_Arvi.pdf#page=22)

## 在白盒里，让一次移动暴露一处错误

下面是本站自拟的纸面或 UE 网格练习。只做玩家控制、可推两种性质，用两个普通物体和可移动字块就够了。每次推动字块后列出识别到的句子，再由另一个观察者预测下一次移动会发生什么。

1. 把“石头、是、可推”和“旗子、是、玩家”排成连续六格。写下两条生效规则和各自用到的三块字。移走第二句的动词，检查第一句还能否独立生效。
2. 增加一种条件，让可控物体须同时与两种指定地物同格。在三个测试格分别只放第一种、只放第二种、两种都放。预期只有第三格能触发控制。若三个格都能触发，应回查条件的分组。
3. 把基本规则和条件放回原位，抄下现在应高亮的字块。如果规则的效果已经改变，亮的却还是上回的字，检查生效记录保存的是棋盘上的哪个实例。用这三组记录向面试官说明，流程在哪一步从空间布局变成了能验证的玩法。
