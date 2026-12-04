---
title: "AI 明明离目标更近，为什么还走贵了？"
subtitle: "精读 Amit Patel 的 A* 入门，用一张四节点的门与走廊图，把游戏规则、搜索次序和实际移动分开验证。"
kind: "文章精读"
group: "Red Blob Games"
categories: ["design","engine","authors"]
sourceAuthors: ["Amit Patel"]
keywords: ["A*","AStar","寻路","游戏 AI","Dijkstra","图搜索","启发式","Red Blob Games"]
status: "原文精读"
related: ["gdc-2009","gdc-2013"]
sources: [{"label":"Amit Patel · Introduction to the A* Algorithm（含互动图与代码）","url":"https://www.redblobgames.com/pathfinding/a-star/introduction.html"},{"label":"配套实现索引 · Implementation of A*","url":"https://www.redblobgames.com/pathfinding/a-star/implementation.html"}]
---

在自己的潜行关卡里，出口只隔着一扇重门。推门要九秒，绕过三段走廊只要四秒。若守卫一看到门后的出口就停止搜索，它每次都会选慢路。沿着这个例子读 Patel 的教程：先决定地图中的门该如何表示，再看搜索在哪一步才有资格宣布找到了最低代价。

本文完整阅读 2014 年发布的 *Introduction to the A\* Algorithm*，覆盖地图表示、广度优先、提前退出、移动成本、启发式与文末选型。配套实现页用于定位 C++ 示例，下文的门与走廊案例为本站另建的实验。[原文](https://www.redblobgames.com/pathfinding/a-star/introduction.html)

## 「最短」是由图定义的

把出口画在玩家正前方，并不表示 AI 知道出口的门能推开。Patel 的第一幅对照图让外观不同的地图共用一套节点和边。由此可以先问关卡设计师：这扇门代表一次耗时的通行，还是玩家取得钥匙前根本无法采取的行动？前者可以用较贵的边表示，后者需要根据角色状态确定这条边是否存在。如果沿途会捡到钥匙，「同一地点、有钥匙」和「同一地点、无钥匙」甚至应当是两个搜索状态。后一句是本文对作者建模原则的应用。[原文「Representing the map」](https://www.redblobgames.com/pathfinding/a-star/introduction.html)

## 一条直达边，足以让错误的提前退出暴露出来

设 S 为起点、G 为出口，B、C 为绕路走廊的两个转角。直达重门一次通行耗时 9 秒；绕路的三条边依次耗时 1、2、1 秒。队列第一次扩展 S 时就能发现 G。此刻的 9 秒只是第一份报价，尚未与绕路比较。若把「目标加入队列」写成成功返回，搜索会稳定地产生一条昂贵路线。作者把通用的结束检查放在队列取出节点时，这使得按总代价排序的队列有机会先处理更便宜的分支。[原文「Early exit」「Movement costs」](https://www.redblobgames.com/pathfinding/a-star/introduction.html)

给 S、B、C、G 赋坐标 (0,0)、(0,1)、(2,1)、(2,0)。在这四条边上，曼哈顿距离乘以每格 1 秒，给出剩余时间的一个下界。固定相同的图与邻居顺序，只替换从优先队列取节点的依据，本地重算得到下表。取出顺序包含目标。

| 排序依据 | 取出顺序 | 到达 G 的成本 |
| --- | --- | --- |
| 只看预计还需的时间 h | S、G | 9 秒 |
| 只看已经花费的时间 g | S、B、C、G | 4 秒 |
| 同时看 g + h | S、B、C、G | 4 秒 |

A* 在本例没有比 Dijkstra 少取节点。它成立的理由是答案仍为 4，且在更大地图上有机会减少无关方向的扩展。代码评审可以就此问两件事：发现更便宜前驱时是否更新累计成本并重新排队？抵达目标所采用的终止条件，是否和队列实际优先级匹配？原文的可拖动墙体演示能直观看到贪心搜索在障碍物前选错方向。[原文「Heuristic search」「The A* algorithm」](https://www.redblobgames.com/pathfinding/a-star/introduction.html)

## 给传送门定价时，启发式也要重审

若同一扇门接下来改成无需等候的传送门，远距离可以低成本跨过。原先按每格一秒估价的函数就可能高估代价。此时「直线更短」和「时间更少」的关系已经变了。一个可检验的做法是先设 h=0 建立对照，再设计有明确下界的新估价。测试应比较总通行成本，不能只看调试绘制出来的折线长度。即使两版都最优，路径本身也可能不同，因为并列最短路可以有多条。[原文「The A* algorithm」「More」](https://www.redblobgames.com/pathfinding/a-star/introduction.html)

若问题是「所有刷怪点到同一出口的剩余时间」，还可以在反向图上从出口运行一次 Dijkstra，供多个角色查询。对于单向门，构造反向图时保留原边的费用并反转方向。这个推导利用了作者对「到一个点」和「到所有点」两种需求的区分。它不处理两只角色在门口互相挡路，局部避让仍需另一层行为。[原文「More」](https://www.redblobgames.com/pathfinding/a-star/introduction.html)

## UE 练习：判错时把责任定位到一层

在调试关卡放四个 Target Point，用数据表记录有向边和秒数。先验证上述 9 对 4 的结果，再让 AI 角色沿节点实际移动。每轮保留三列记录：规划返回的节点序列、各边的配置成本、角色真实通过时间。只改变重门的等候时间重跑；若规划仍选旧路，检查缓存和边权刷新；若规划正确但移动迟迟到不了，单独复查开门行为、过门宽度与转弯动作。

最后断开所有通往 G 的边，检查返回「不可达」时是否还尝试回溯前驱。前文表格是独立图搜索实测值，这个 UE 关卡练习尚待引擎内验证。[作者的 C++ 实现与排错章节](https://www.redblobgames.com/pathfinding/a-star/implementation.html)
