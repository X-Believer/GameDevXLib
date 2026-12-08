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

在潜行关卡里，出口往往就隔着一扇重门。推开这扇门要 9 秒，而绕过三段走廊只需要 4 秒。如果守卫一看到门后的出口就立刻停下搜索，每次都会挑走那条更慢的路。这篇档案对照 Amit Patel 2014 年发布的 *Introduction to the A\* Algorithm*，梳理地图表示、广度优先、提前退出、移动成本、启发式与文末选型，并结合配套 C++ 实现页与本站另建的门和走廊实验来核对细节。[原文](https://www.redblobgames.com/pathfinding/a-star/introduction.html)

<span id="最短是由图定义的" aria-hidden="true"></span>

## 图决定了“最短”到底算什么

出口画在玩家正前方，并不代表 AI 知道那扇门能推开。Patel 的第一幅对照图让外观不同的地图共用一套节点和边，帮助关卡设计师先把规则说清楚：这扇门是一次耗时的通行，还是拿到钥匙前根本做不到的动作？如果是耗时的通行，可以用代价更高的边表示；如果是未拿钥匙就无法通行的动作，则需要按角色状态决定这条边是否存在。若途中还能捡到钥匙，“同一地点、有钥匙”与“同一地点、无钥匙”甚至应当拆成两个搜索状态，这是本文对作者建模原则的应用。[原文「Representing the map」](https://www.redblobgames.com/pathfinding/a-star/introduction.html)

<span id="一条直达边足以让错误的提前退出暴露出来" aria-hidden="true"></span>

## 一条直达边，就能让错误的提前退出露馅

设 S 为起点、G 为出口，B 和 C 为绕路走廊的两个转角。直达重门一次通行耗时 9 秒，绕路的三条边依次耗时 1 秒、2 秒、1 秒。队列第一次扩展 S 时就能发现 G，但这 9 秒只是第一份报价，还没有和绕路比较。如果把“目标加入队列”直接写成成功返回，搜索就会稳定产出一条昂贵路线；Patel 把通用的结束检查放在从队列取出节点时，从而让按总代价排序的队列有机会先处理更便宜的分支。[原文「Early exit」「Movement costs」](https://www.redblobgames.com/pathfinding/a-star/introduction.html)

给 S、B、C、G 赋坐标 (0,0)、(0,1)、(2,1)、(2,0)。在这四条边上，曼哈顿距离乘以每格 1 秒可给出剩余时间的一个下界。在固定相同图与邻居顺序、只替换优先队列取节点依据的本地重算中，取出顺序包含目标，结果如下。

| 排序依据 | 取出顺序 | 到达 G 的成本 |
| --- | --- | --- |
| 只看预计还需的时间 h | S、G | 9 秒 |
| 只看已经花费的时间 g | S、B、C、G | 4 秒 |
| 同时看 g + h | S、B、C、G | 4 秒 |

在这个例子里，A* 并没有比 Dijkstra 少取节点；它站得住脚，是因为最终成本依然是 4 秒，而且在更大地图上有机会减少无关方向的扩展。做代码评审时可以重点追问两件事：发现更便宜前驱时是否更新累计成本并重新排队，以及抵达目标的终止条件是否与队列实际优先级一致。原文的可拖动墙体演示则能直观呈现贪心搜索在障碍物前选错方向的现象。[原文「Heuristic search」「The A* algorithm」](https://www.redblobgames.com/pathfinding/a-star/introduction.html)

<span id="给传送门定价时启发式也要重审" aria-hidden="true"></span>

## 门改成传送门后，启发式也得跟着改

如果同一扇门后来改成无需等候的传送门，远距离也能低成本跨过，原先按每格 1 秒估价的函数就可能高估代价。此时“直线更短”和“时间更少”的关系已经改变。一个可检验的做法是先设 h=0 建立对照，再设计有明确下界的新估价，并在测试时比较总通行成本，而不是只看调试绘制出的折线长度；即便两版都最优，路径本身也可能不同，因为并列最短路可以有多条。[原文「The A* algorithm」「More」](https://www.redblobgames.com/pathfinding/a-star/introduction.html)

当问题变成“所有刷怪点到同一出口的剩余时间”时，还可以在反向图上从出口运行一次 Dijkstra，供多个角色查询。遇到单向门时，构造反向图要保留原边费用并反转方向，这一推导利用了作者对“到一个点”与“到所有点”两种需求的区分，但不会处理两只角色在门口互相挡路的情况，局部避让仍需另一层行为。[原文「More」](https://www.redblobgames.com/pathfinding/a-star/introduction.html)

<span id="ue-练习判错时把责任定位到一层" aria-hidden="true"></span>

## 用虚幻引擎关卡练习把问题拆到对应层级

调试关卡时可以放四个 Target Point，用数据表记录有向边和秒数。先验证前面 9 秒对 4 秒的结果，再让 AI 角色沿节点实际移动，每轮保留三列记录：规划返回的节点序列、各边的配置成本、角色真实通过时间。只修改重门的等候时间重跑时，若规划仍选旧路，就检查缓存与边权刷新；若规划正确但移动迟迟不到，则单独复查开门行为、过门宽度与转弯动作。

最后断开所有通往 G 的边，检查返回“不可达”时是否还尝试回溯前驱。前文表格是独立图搜索实测值，而这套虚幻引擎关卡练习目前仍待引擎内验证。[作者的 C++ 实现与排错章节](https://www.redblobgames.com/pathfinding/a-star/implementation.html)
