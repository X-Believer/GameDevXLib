---
title: "成就提示接到了消息，为什么角色移动突然卡了一下？"
subtitle: "同步通知改变了代码依赖关系，仍需要仔细安排谁为回调花去的时间买单。"
kind: "章节研读"
group: "Game Programming Patterns · 原作者公开书稿"
categories: ["books","engine","source"]
sourceAuthors: ["Robert Nystrom"]
keywords: "观察者 同步广播 成就 时序 帧耗"
status: "公开书稿选节与实例推演"
sources: [{"label":"原作者书稿 · It’s too fast?","url":"https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/observer.markdown#L278-L300"}]
---

## 订阅者可以远在别处，执行仍在同一条调用链上

章节以成就系统观察游戏事件为出发点，并指出传统观察者模式会同步调用订阅者。发布者要等所有回调返回才能继续执行。设一个角色抵达地标，成就监听者先记录达成，再读图标、写存档。如果后两步也同步执行，玩家就会觉得抵达地标时移动顿了一下。[书稿对应小节](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/observer.markdown#L278-L300)

## 把“当下必须确定”与“稍后可以展示”写清楚

本站例子中，达成条件可能只在这一帧成立，判定时应当记下地标 ID、角色 ID 和达成时刻。如果将整次判定推迟，却只记住角色指针，下一帧角色可能已经离开。反过来，提示图标和提示音通常可以使用已经确定的结果稍后展示。分开安排两步，开发者才有机会既保住规则语义，又缩短主流程的等待。

## 给调用边界打两个时间点

在发布事件前后记录耗时，再分别记录每个订阅者执行的区间。用无界面、单成就、多个提示连续达成三种情形比较。如果发布前后很慢而规则判定只占一小段，就能沿着具体监听者定位。若希望界面延后，还应加一个角色已经退场的用例，确认可延迟的通知不再依赖短寿命对象。
