---
title: "《战神 诸神黄昏》里，换一颗附魔为什么要看见所有槽位？"
subtitle: "Zach Bohn 对照两代《战神》的界面，追踪附魔、跨界传送和动态排版各自解决了什么问题。"
year: "2023"
kind: "GDC 精读"
group: "GDC 2023"
categories: ["gdc","design"]
speakers: ["Zach Bohn"]
keywords: ["God of War Ragnarök","战神","UI","手柄导航","附魔","动态排版","可访问性"]
status: "全场转录精读"
sources: [{"label":"GDC Vault · 场次与讲者","url":"https://gdcvault.com/play/1029143/-God-of-War-Ragnarok"},{"label":"GDC 官方录像","url":"https://www.youtube.com/watch?v=C5gfkeFXDq8"},{"label":"公开英文机器转录","url":"https://dklassic.github.io/GDC-transcript/?v=C5gfkeFXDq8"}]
related: ["tga-2022-god-of-war-ragnarok","gdc-2013-mark-of-the-ninja"]
---

给奎托斯换一件附魔时，玩家常常想先弄清整套搭配有哪些加成，再决定新拿到的附魔该装在哪个槽。2018 年的《战神》把附魔挂在各件装备下，玩家得逐件翻看。《战神 诸神黄昏》先把九个槽搬到一个护符上，又做了两轮导航迭代才把问题解决。Santa Monica Studio 高级技术设计师 Zach Bohn 在 GDC 2023 用这段过程讲续作的 UI。本文对读 00:12 到 1:03:09 的英文机器转录，包含问答，讲者姓名按官方场次核对。[GDC 场次](https://gdcvault.com/play/1029143/-God-of-War-Ragnarok) · [完整转录](https://dklassic.github.io/GDC-transcript/?v=C5gfkeFXDq8)

## 选物品时保留槽位，选槽位时保留物品

护符第一版沿用了装备菜单的操作顺序，选一个槽，再钻进这个槽的候选清单。所有附魔已经集合到一个系统里，玩家在操作时依旧会丢掉其他槽的上下文。成品把物品和槽位同时放在画面上，为此允许界面覆盖角色模型；熟悉系统的玩家也能反向操作，先聚焦右侧槽位再挑物品，方便成套重配。这两条路径其实服务于不同的起点。捡到一件好东西时，玩家从物品找去处。做完整搭配时，玩家更可能从一处需要替换的槽开始。试玩反馈连续出现后，团队才着手改线框，后来同一套导航也用在同伴配件上。[37:10，护符的第一版](https://www.youtube.com/watch?v=C5gfkeFXDq8&t=2230s) · [39:03，双列与反向操作](https://www.youtube.com/watch?v=C5gfkeFXDq8&t=2343s) · [54:26，问答中的试玩复盘](https://www.youtube.com/watch?v=C5gfkeFXDq8&t=3266s)

## 传送门上的任务信息减少来回翻菜单

试玩录像里，玩家到了神秘传送门，反复打开暂停菜单核对要去哪个国度。团队把任务图标放到门上，再在旁边列出实际任务。道具穿戴和跨界传送有同一个麻烦：玩家已经来到要做决定的地方，支持判断的信息还留在另一层。这也给界面评审提供了一个好问题。用户打开第二个菜单时，记下他在那里找什么。只补一个图标也许能回答哪里有任务，但想知道是哪项任务，还得在原地看见名字。[24:54，传送从神殿移到门户](https://www.youtube.com/watch?v=C5gfkeFXDq8&t=1494s) · [27:05，录像里发现的折返](https://www.youtube.com/watch?v=C5gfkeFXDq8&t=1625s)

## 排版要容得下长文字，动效要经得起快操作

Bohn 说续作为正文设了 24 点的设计下限，并支持字体缩放。详情卡里的字段按前一项实际占用的高度往下排，因此一段译文变长时，属性、技能说明和后续内容还有地方可去。日记翻页遇到的是另一类约束。既然翻动时当前两页和下一组页面会同时出现，原本能复用的标题和列表需要在转换时分别存在，任意分类换页又把组合数推高。Bohn 把日记列为投入与效果失衡的案例。如果自己做装备面板，可以拿最长的译文、最大字号、已有满槽和空槽混合的存档来试换装，并用手柄快速切页。除了画面有没有叠字，还要记录焦点落点、确认键的对象，以及玩家能否在一眼之内判断替换前后的结果。[33:28，字号与动态卡片](https://www.youtube.com/watch?v=C5gfkeFXDq8&t=2008s) · [43:39，日记的翻页成本](https://www.youtube.com/watch?v=C5gfkeFXDq8&t=2619s) · [55:29，问答中的字体内存取舍](https://www.youtube.com/watch?v=C5gfkeFXDq8&t=3329s)
