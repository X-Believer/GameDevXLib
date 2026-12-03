---
title: "当一份机器人餐点有多种做法，关卡应该验收什么？"
subtitle: "数学流水线让玩家自己拼出解法，也让设计者必须分清目标值与参考步骤。"
kind: "Jam 作品分析"
group: "GMTK 2025 · Mark’s Favourites"
year: "2025"
categories: ["jams","design"]
sourceAuthors: ["Q34"]
keywords: "数学 解谜 等价解 流水线 输出验证"
status: "评委入选记录与作者说明对读"
sources: [{"label":"Cooking (by the) Numbers · 作者发布页","url":"https://q34dev.itch.io/cooking-by-the-numbers"},{"label":"GMTK 2025 · Mark’s Favourites","url":"https://itch.io/jam/gmtk-2025/results"}]
---

## 机器人点的是一个结果

作者把数字变成食材：送入一个起始值，经过执行数学变换的节点，最后为机器人提供目标数字。作品明确允许多解，连接方式由玩家搭建。一个只认标准布局的通关判定会误伤正确答案；一个只让某个常量混过关的判定，也可能失去设计者真正想教的内容。[作者作品页](https://q34dev.itch.io/cooking-by-the-numbers)

## 对一个输入成立和对一组输入成立，差在哪里？

假设本站另设一道练习，给起点 2，目标 6。“乘三”和“加四”都正确。若目标本来就是让玩家用有限节点凑出一道菜，两种都值得认可。若目标是发明一台能让不同订单都变成三倍的机器，再输入 3 就能区分两种做法：一台输出 9，一台输出 7。哪种算通关应由题意来决定，不能让测试数据偷偷替关卡下定义。

## 玩家能否看见中间产物？

在自己做的原型里，随机截停一颗数字球，请试玩者说出它刚经历了哪一步、接下来会怎么变。如果他只能从终点重算整条线路，给每条连线标出最近一次经过的数值可能比加提示按钮更有效。新增反馈也要再测：若答案直接铺满整张图，玩家也可能只会盲调到终点正确。

Cooking (by the) Numbers 入选 2025 年 Mark’s Favourites；该栏多部作品并列。本文的机制依据为作者公开说明。[主办方榜单](https://itch.io/jam/gmtk-2025/results)
