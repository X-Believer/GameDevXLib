---
title: "《无畏契约》每帧有 7.81 毫秒，为什么团队只给一场比赛 2.34 毫秒？"
subtitle: "服务器帧率、单核承载的比赛数量和操作系统开销，怎样共同变成一份能追踪的性能预算。"
kind: "行业报道"
group: "Riot Games · 工程师手记"
year: "2020"
categories: ["industry","engine"]
sourceAuthors: ["Brent Randall"]
keywords: "无畏契约 VALORANT 128 tick 服务器 CPU 帧时间 性能预算 多实例 共享缓存 负载测试"
status: "工程师原文专题研读 · Tick 预算、子系统与整机压测"
sources: [{"label":"Brent Randall · VALORANT’s 128-Tick Servers","url":"https://www.riotgames.com/en/news/valorants-128-tick-servers"}]
---

## 帧间隔属于时钟，CPU 时间还得分给其他比赛

Riot 工程师 Brent Randall 给出的起点是每秒更新 128 次，每轮只有约 7.8125 毫秒。团队以一颗物理核心承载三场比赛来倒推，先得到每场约 2.60 毫秒，再给操作系统、调度和同机软件留出 10%，于是单场目标降到约 2.34 毫秒。这是当时部署条件下的工程预算，衡量的是一场模拟每帧可消耗的处理时间。[原文中的目标推导](https://www.riotgames.com/en/news/valorants-128-tick-servers)

## 一场跑得快，为什么还要把整台机器装满？

一场测试赛能独享原本会被邻居争用的缓存。团队把一百多个实例放进整机压测后，看到负载增加时单局帧时间发生变化，进一步检查共享缓存和内存访问。另一种优化来自游戏规则：购买阶段有出生屏障保护，原文据此讨论了省掉服务端动画工作。判断这类改动时，得同时知道服务器需要保证哪些判定，以及整台机器上有多少局正处在这个阶段。[原文的购买阶段与整机负载测试](https://www.riotgames.com/en/news/valorants-128-tick-servers)

## 给自己的专服画两条曲线

同一张测试地图、同一组输入，先逐步增加单局里活跃角色的数量，再固定单局内容，逐步增加同机实例。两种试验分别记录平均和高分位帧耗时，并标注交火、等待和回合切换。若多人同机才出现抖动，就优先检查共享资源和调度；若单局交火马上超时，先定位交火阶段最昂贵的子系统。
