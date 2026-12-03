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

关卡生成器把入口、宝箱、上锁的大门和出口都连了起来。调试视图里没有孤岛，玩家却被困在第二个房间：开门需要的钥匙，恰好放在门后。地图满足了几何上的连通，任务却没有一个能够先执行的下一步。

**材料关系。** 《Game Mechanics: Advanced Game Design》第十章的目录包含任务与游戏空间。本篇实际研读的是合著者 Joris Dormans 与 Sander Bakkes 的 2011 年论文 *Generating Missions and Spaces for Adaptable Play Experiences*，正文印刷页 216–228。下文的图号属于这篇论文。[大学出版记录](https://research.hva.nl/en/publications/3927e1cc-d020-4ee0-b634-a2b86cfd95a7) · [论文全文](https://pure.hva.nl/ws/files/149264/453867_Dormans_Bakkes_-_Generating_Missions_and_Spaces_for_Adaptable_Play_Experiences.pdf) · [出版社全书目录](https://www.peachpit.com/store/game-mechanics-advanced-game-design-9780321820273)

## “必须先做什么”与“门开在哪里”回答两类问题

论文先拆解《塞尔达传说：黄昏公主》的森林神殿。房间里可能先遇到一个现在还不能通过的阻碍，拿到能力后再回来。玩家在空间里绕了一圈，在任务依赖上却一直向前推进。要是只留下一串带坐标的房间，两种顺序被挤在同一张表里，设计师很难分辨绕路是不是有意安排。反过来，只知道先拿什么再用什么，又无法判断回访会不会让人多跑一段空路。[论文图 1 与任务、空间的对照](https://pure.hva.nl/ws/files/149264/453867_Dormans_Bakkes_-_Generating_Missions_and_Spaces_for_Adaptable_Play_Experiences.pdf#page=4)

作者先用规则改写任务图，让一项任务展开成多项带着前置关系的任务，再把任务结构转换为空间。后续不同的形状规则，可以让同类结构形成自然洞穴或更规整的人造房间。美术与形状可以变化；“能到达钥匙所在处”这样的条件却必须在最终布局里仍然成立。[论文图 8–15](https://pure.hva.nl/ws/files/149264/453867_Dormans_Bakkes_-_Generating_Missions_and_Spaces_for_Adaptable_Play_Experiences.pdf#page=7) · [两种空间结果，图 18–19](https://pure.hva.nl/ws/files/149264/453867_Dormans_Bakkes_-_Generating_Missions_and_Spaces_for_Adaptable_Play_Experiences.pdf#page=9)

## 不用进引擎，先试一次带钥匙的遍历

本站的纸面关卡有四个房间。入口连中庭，中庭向北经过一道锁门去出口，向西有一间普通库房。先把钥匙放在库房，用一枚棋子和一张钥匙卡走图：第一次经过中庭时北门不可通行，回来时可以。把钥匙挪到出口，同样四个房间和三条连接，此时玩家第一次到中庭和每次回来都没有钥匙。

把这个练习写成验证器时，搜索状态至少要记“所在房间”和“是否持钥匙”。若只用房间编号标记已访问，即使第一种布局也可能被误判：回到中庭的是拥有新能力的玩家。项目引入一次性钥匙、单向门或能改变地形的开关后，对应状态也需要纳入检查。这个验证器是本站的推导，论文关注的是怎样生成这些结构。

## 原型做到了哪一步？

论文末尾用表 I 区分了实现状态。任务和空间的生成已进入原型，根据玩家模型进行适配的各项技术完成度不同。拿它做项目参考时，可以先用两套空间规则验证同一任务保证是否成立，再考虑根据玩家行为选择哪套规则。这样的测试可以支持“生成器保留了前置关系”，至于是否改善某类玩家的实际体验，还要靠另一次面向玩家的验证。[论文表 I 与结论](https://pure.hva.nl/ws/files/149264/453867_Dormans_Bakkes_-_Generating_Missions_and_Spaces_for_Adaptable_Play_Experiences.pdf#page=13)
