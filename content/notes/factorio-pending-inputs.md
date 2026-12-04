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

《异星工厂》让玩家采矿、架设传送带，再用机器把原料变成零件。联机时，两个人在不同位置操作，却要认出同一座工厂：身边的机器刚被同伴替换，自己按下打开面板时，屏幕该等双方确认多久？开发日志用这个小动作解释了为什么一座井然有序的工厂，仍然可能玩起来很迟钝。

## 搬动传送带上的每件物品，还是交换玩家的决定？

在这篇为 0.12 开发写的日志里，Tomas 解释了联机时打开机器面板也可能令人感觉迟钝的原因：各方要按相同顺序应用玩家指令，本地输入在正式生效前需要等待。整座工厂持续变化，传送带上同时移动大量物件，频繁传送整个世界状态并不符合当时这款游戏的需求。团队转而挑选玩家最敏感的一组动作，包括行走、打开界面和放置实体，先改善它们的即时反馈。[作者对确定性与操作延迟的说明](https://www.factorio.com/blog/post/fff-83)

## 另一个人刚好在你面前修了堵墙

你按下前进，本地画面可以马上让角色迈步。等各方认可的模拟推进一轮，客户端从最新的共同状态重新应用尚未确认的输入。如果同伴造的墙此时已经在共同状态里，同一道向前指令只能把你带到墙前。画面可能会把角色拉回来，这次修正用到的是墙和玩家的位置。 [Latency State 小节里的造墙例子](https://www.factorio.com/blog/post/fff-83)

<figure class="archive-figure">
  <img src="../../labs/archive-figures/factorio-local-prediction-zh.svg" width="720" height="420" loading="lazy" decoding="async" alt="本地先显示向前走。共享状态里确认墙的位置后，重放同一条输入，人物停在墙前。">
  <figcaption>本站原创示意 · 本地先显示向前走。共享状态里确认墙的位置后，重放同一条输入，人物停在墙前。</figcaption>
</figure>

## 把一次按键记录成两个时刻

用两人原型记录“按键到首次可见反馈”和“按键到所有参与方确认”的时间。先在空地前进，再请另一人恰好放障碍。检查第二次是否能回到双方一致的位置，以及等待期间哪些 UI 可以即时更新。原文也把载具碰撞列为更棘手的候选项；测试角色走路得到的结论，不能直接用来保证汽车与列车也会表现良好。
