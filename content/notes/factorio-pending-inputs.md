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

想象你在《异星工厂》的联机房间里，刚走到一台机器旁准备打开它的面板，而同伴在几步之外刚刚把这台机器替换掉。屏幕上的界面该等双方确认多久才算合理？当多名玩家分散在工厂各处操作时，大家必须认出同一座工厂，而这个看似微小的面板开启动作，恰恰点出了为什么一座运转顺畅的工厂，在操作手感上依然可能显得迟钝。

<span id="搬动传送带上的每件物品还是交换玩家的决定" aria-hidden="true"></span>

## 为什么不搬运整座工厂，而挑敏感动作先改

在为《异星工厂》0.12 版本开发撰写的日志中，Tomas 说明了为什么联机打开机器面板也会让人觉得不够跟手：联机各方必须按相同顺序执行玩家指令，因此本地输入在正式生效前需要等待确认。整座工厂处于持续变化之中，传送带上同时搬运着大量物品，频繁同步完整世界状态并不符合当时这款游戏的实际需求。于是团队没有走同步全图状态的路线，而是挑出玩家感知最敏感的一组动作——包括行走、打开界面以及放置实体——优先改善它们的即时反馈。 [作者对确定性与操作延迟的说明](https://www.factorio.com/blog/post/fff-83)

<span id="另一个人刚好在你面前修了堵墙" aria-hidden="true"></span>

## 角色先迈一步，再按共享状态重放输入

把目光放到角色移动上，当你按下前进键时，本地画面可以先让角色迈出一步，不必干等远端确认。等各方认可的模拟推进一轮之后，客户端会从最新的共同状态出发，重新应用尚未确认的输入。如果此时共同状态里已经出现了同伴刚造好的墙，同一条向前指令只能把角色带到墙前，画面就可能出现把角色拉回来的修正，而这次修正依赖的是墙与玩家的位置。 [Latency State 小节里的造墙例子](https://www.factorio.com/blog/post/fff-83)

<figure class="archive-figure">
  <img src="../../labs/archive-figures/factorio-local-prediction-zh.svg" width="720" height="420" loading="lazy" decoding="async" alt="本地先显示向前走。共享状态里确认墙的位置后，重放同一条输入，人物停在墙前。">
  <figcaption>本站原创示意 · 本地先显示向前走。共享状态里确认墙的位置后，重放同一条输入，人物停在墙前。</figcaption>
</figure>

<span id="把一次按键记录成两个时刻" aria-hidden="true"></span>

## 用双人原型记录两个时刻，并留出载具边界

要做进一步验证，可以通过两人原型把一次按键记录成两个时间点：“按键到首次可见反馈”的时间，以及“按键到所有参与方确认”的时间。测试时可以先在空地上向前移动，再让另一人恰好在路径上放置障碍，观察第二次能否回到双方一致的位置，并梳理等待期间哪些界面元素可以即时更新。此外，日志也把载具碰撞列为更棘手的候选项；从角色走路测试中得到的结论，并不能直接用来保证汽车与列车同样表现良好。
