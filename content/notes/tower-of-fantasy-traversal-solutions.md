---
title: "《幻塔》里能靠一件武器跑图，关卡设计者该怎样判断这条捷径？"
subtitle: "制作人 Kee Zhang 谈源器和武器如何参与地图解谜。设计时先写清玩家要达到的条件，再决定允许哪些走法。"
kind: "开发者访谈"
group: "Unreal Engine · 幻塔工作室"
year: "2023"
categories: ["industry","design"]
sourceAuthors: ["Mike Williams"]
interviewees: ["Kee Zhang"]
keywords: "幻塔 Tower of Fantasy 源器 喷气背包 钩爪 系统设计 开放世界 探索 多解 关卡"
status: "文字访谈专题研读 · 地图属性交互与源器问答"
sources: [{"label":"Mike Williams 访谈 · 地图中的交互物品与源器","url":"https://www.unrealengine.com/developer-interviews/tower-of-fantasy-leverages-unreal-engine-to-bring-open-world-action-to-mobile-pc-and-playstation?lang=zh-CN","interview":{"format":"公开文字访谈","guest":"Kee Zhang"}}]
---

## 同一个机关，玩家背包里的动词不一样

制作人 Kee Zhang 说，团队给世界里的交互物品赋予多种自然属性，并设计属性间的反应。人物身上的武器和源器又提供位移等能力：玩家可以先爬到山顶，再用喷射器滑向首领上方，某些武器技能甚至会被当成赶路工具。对策划来说，新问题是哪些抵达方式都应该得到承认。[地图设计、源器与武器的两段问答](https://www.unrealengine.com/developer-interviews/tower-of-fantasy-leverages-unreal-engine-to-bring-open-world-action-to-mobile-pc-and-playstation?lang=zh-CN)

## 用结果写目标，用路径描述学习机会

假设任务要求玩家到对岸点亮信标。一条路需要放下桥，另一条可以从高处滑翔。若关卡要考察的是对地形的观察，两路都成立；若本段负责教会新玩家操作绞盘，直接抵达对岸就可能让后续关卡默认的技能还没学会。两个任务表面都写着“点亮信标”，验收条件差别很大。这个信标是阅读练习里的虚构实例，原访谈讨论的是开放系统允许的多种解法。

## 用两份存档找出不小心写死的前置条件

给一份存档基础移动，另一份加入位移工具。从两侧进入终点，各自尝试触发目标、离开和重进，再检查奖励和下一段对话。若滑翔者落地后只能倒回桥头触发机关，记录哪一个触发器承担了隐含前置条件。这样可以保留玩家发现捷径的乐趣，也能明确哪些教学必须放在所有路线都会经过的位置。
