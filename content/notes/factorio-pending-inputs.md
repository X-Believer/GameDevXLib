---
title: "《异星工厂》怎样让角色立即迈步，又不抢跑整座工厂？"
subtitle: "开发日志用一堵突然出现的墙，讲清楚本地待确认操作怎样与确定性模拟相处。"
kind: "行业报道"
group: "Wube Software · Friday Facts"
year: "2015"
categories: ["industry","engine"]
sourceAuthors: ["Tomas"]
keywords: "异星工厂 Factorio Friday Facts 确定性 锁步 延迟隐藏 多人同步 本地预测 输入重放"
status: "原始开发日志专题研读 · Latency Hiding 与 Latency State，0.12 开发时期"
sources: [{"label":"Tomas · Friday Facts #83，Latency Hiding / Latency State","url":"https://www.factorio.com/blog/post/fff-83"}]
---

## 搬动传送带上的每件物品，还是交换玩家的决定？

在这篇为 0.12 开发写的日志里，Tomas 解释了联机时打开机器面板也可能令人感觉迟钝的原因：各方要按相同顺序应用玩家指令，本地输入在正式生效前需要等待。整座工厂持续变化，传送带上同时移动大量物件，频繁传送整个世界状态并不符合当时这款游戏的需求。团队转而挑选玩家最敏感的一组动作，包括行走、打开界面和放置实体，先改善它们的即时反馈。[作者对确定性与操作延迟的说明](https://www.factorio.com/blog/post/fff-83)

## 另一个人刚好在你面前修了堵墙

本地玩家按下向前走，画面可以立即表现角色起步。等共同认可的模拟推进一轮，本地用真实状态作为新起点，再应用尚未确认的操作。如果这时已经收到另一名玩家在前方造墙的指令，同样的向前输入会产生新结果：人走到墙前便停下。玩家可能看到位置回跳，但不用推测每条传送带在这期间发生了什么。[Latency State 小节里的造墙例子](https://www.factorio.com/blog/post/fff-83)

## 把一次按键记录成两个时刻

用两人原型记录“按键到首次可见反馈”和“按键到所有参与方确认”的时间。先在空地前进，再请另一人恰好放障碍。检查第二次是否能回到双方一致的位置，以及等待期间哪些 UI 可以即时更新。原文也把载具碰撞列为更棘手的候选项；测试角色走路得到的结论，不能直接用来保证汽车与列车也会表现良好。
