---
title: "一张连通的地牢图，为什么仍然可能无法通关？"
subtitle: "对读 Dormans 与 Bakkes 的论文，从取得钥匙的先后关系出发，再决定隔壁房间究竟通向哪里。"
kind: "文章精读"
group: "《Game Mechanics》第十章主题延伸 · 作者论文"
categories: ["books","design"]
sourceAuthors: ["Joris Dormans","Sander Bakkes"]
keywords: ["任务图","空间图","程序化关卡","图文法","形状文法","塞尔达传说","可达性","Missions and Game Spaces"]
status: "机构库完整作者论文研读"
sources: [{"label":"阿姆斯特丹应用科学大学 · 论文与出版信息","url":"https://research.hva.nl/en/publications/3927e1cc-d020-4ee0-b634-a2b86cfd95a7"},{"label":"大学机构库 · IEEE 最终发表版全文","url":"https://pure.hva.nl/ws/files/149264/453867_Dormans_Bakkes_-_Generating_Missions_and_Spaces_for_Adaptable_Play_Experiences.pdf"},{"label":"Pearson · 第十章标题与目录","url":"https://www.peachpit.com/store/game-mechanics-advanced-game-design-9780321820273"}]
related: ["gdc-2008-portal"]
---

关卡生成器已经把入口、宝箱、上锁的大门和出口全部连接起来。在引擎的调试视图里，整个地图没有任何孤岛，但玩家一旦进入第二个房间就会彻底卡死——开门所需的钥匙，恰好被生成在了大门的另一侧。这种地牢虽然满足了几何意义上的连通性，但在任务逻辑上却找不到任何可以优先执行的下一步。

关于资料来源的说明：《Game Mechanics: Advanced Game Design》第十章的目录涵盖了任务与游戏空间的相关议题，而本篇档案实际研读的是合著者 Joris Dormans 与 Sander Bakkes 于 2011 年发表的论文《Generating Missions and Spaces for Adaptable Play Experiences》（正文印刷页码为 216–228 页），下文提及的图号均出自这篇论文。[大学出版记录](https://research.hva.nl/en/publications/3927e1cc-d020-4ee0-b634-a2b86cfd95a7)[论文全文](https://pure.hva.nl/ws/files/149264/453867_Dormans_Bakkes_-_Generating_Missions_and_Spaces_for_Adaptable_Play_Experiences.pdf)[出版社全书目录](https://www.peachpit.com/store/game-mechanics-advanced-game-design-9780321820273)

<span id="必须先做什么与门开在哪里回答两类问题" aria-hidden="true"></span>

## 任务依赖与空间布局回答的是两类不同问题

论文在开篇便拆解了《塞尔达传说：黄昏公主》中的森林神殿。玩家在探索房间时，有时会先遇到一个当前无法通过的阻碍，直到获取对应能力后才折返推进。从空间路径上看，玩家在建筑内部绕了一圈；但从任务依赖上看，游戏进度始终在向前迈进。如果设计文档里只留下一串带有坐标的房间列表，空间顺序与逻辑顺序就会被压缩在同一张表里，设计师将很难分辨某次绕路究竟是有意安排的玩法体验，还是冗余的设计失误。反过来，如果只掌握道具的获取与使用顺序，又无法判断回访旧房间是否会让玩家多跑一段无意义的空路。[论文图 1 与任务、空间的对照](https://pure.hva.nl/ws/files/149264/453867_Dormans_Bakkes_-_Generating_Missions_and_Spaces_for_Adaptable_Play_Experiences.pdf#page=4)

为了解开这两层逻辑的耦合，论文作者提出先通过规则改写任务图，将单一目标展开为多项带有前置条件的子任务，随后再把抽象的任务结构转换为具体的游戏空间。在空间生成阶段，后续采用不同的形状规则，可以让同一种任务结构演化出自然洞穴或更为规整的人造房间。无论美术风格与房间轮廓如何变化，诸如“玩家能够到达钥匙所在处”这类核心前置条件，都必须在最终生成的空间布局里依然成立。[论文图 8–15](https://pure.hva.nl/ws/files/149264/453867_Dormans_Bakkes_-_Generating_Missions_and_Spaces_for_Adaptable_Play_Experiences.pdf#page=7)[两种空间结果，图 18–19](https://pure.hva.nl/ws/files/149264/453867_Dormans_Bakkes_-_Generating_Missions_and_Spaces_for_Adaptable_Play_Experiences.pdf#page=9)

<span id="不用进引擎先试一次带钥匙的遍历" aria-hidden="true"></span>

## 不用进引擎，先用纸面原型做一次带钥匙的遍历

在把算法写进游戏引擎之前，我们先用本站设计的一个四房间纸面关卡做一次推演。这张草图包含入口、中庭、库房和出口：入口向内连通中庭，中庭向西连通一间普通库房，向北则隔着一道上锁的大门通往出口。

我们先尝试第一种配置，把钥匙放进西侧的库房，然后用一枚棋子代表玩家、一张卡片代表钥匙来模拟跑图。棋子从入口首次抵达中庭时，通往北侧出口的锁门无法通行；玩家必须先向西进入库房拿到钥匙卡，再折返中庭，此时北门才可以打开。接着我们调整配置，把钥匙直接挪到北侧的出口房间里。地图依然保持着四个房间和三条连接通道，但玩家无论是第一次走进中庭，还是之后每次折返，手里都永远拿不到钥匙，整个关卡陷入死锁。

如果把上述纸面练习编写成自动化的可达性验证器，算法在搜索时记录的状态至少要包含“当前所在房间”与“是否持有钥匙”两个维度。假设代码只用房间编号来标记已访问节点，就连第一种可通关的布局也会被误判为死路——因为第二次回到中庭的，已经是拥有新能力的玩家。当具体项目进一步引入消耗型一次性钥匙、单向门或能够改变地形的机关开关时，对应的状态变量同样需要纳入状态空间的检查范围。需要明确的是，这套验证器的设计属于本站基于论文原理的工程推导，而原论文的核心重点在于如何生成这些关卡结构。

<span id="原型做到了哪一步" aria-hidden="true"></span>

## 原型系统的实现边界与项目落地参考

论文在末尾通过表 I 清晰区分了各项技术的实现状态。其中，任务与空间的生成机制已经进入原型阶段，而根据玩家模型进行动态适配的各项技术则处于不同的完成度。[论文表 I 与结论](https://pure.hva.nl/ws/files/149264/453867_Dormans_Bakkes_-_Generating_Missions_and_Spaces_for_Adaptable_Play_Experiences.pdf#page=13)

在实际游戏项目中参考这套思路时，开发团队可以先用两套不同的空间生成规则去验证同一份任务图，确认核心前置保证在各类地形下是否依然成立，然后再考虑根据玩家的行为特征来动态选择采用哪套空间规则。这类自动化测试能够有力支持“生成器保留了任务前置关系”的技术结论；至于生成的关卡是否真正改善了某类玩家的实际游玩体验，则还需要依赖另一轮面向真实玩家的测试来验证。
