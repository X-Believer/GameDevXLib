---
title: "开场倒计时结束了，为什么下一波的角色类还没就绪？"
subtitle: "沿软类引用、异步加载回调与生成入口，检查倒计时真正保证了什么。"
kind: "课程对读"
group: "Throne · Survival Game Mode"
categories: ["courses","engine","source"]
sourceAuthors: ["Vince Petrelli","Shuyang Xing"]
keywords: "Throne 软引用 TSoftClassPtr RequestAsyncLoad 异步加载 生成 波次 资源就绪"
status: "课程字幕与个人实现对读"
related: []
sources: [{"label":"个人实现 · 按波提交异步请求","url":"https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L110-L130"},{"label":"个人实现 · 倒计时进入生成","url":"https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L51-L73"},{"label":"个人实现 · 从预加载映射取类","url":"https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L154-L163"},{"label":"个人学习仓库 · 本章完成提交","url":"https://github.com/X-Believer/GAS_Learning_Throne/commit/aca1f5629e3ce1efac403dd9b3c1a5e1cad0646b"}]
---

Throne 的生存模式在每波敌人前给玩家一段准备时间。编辑器里反复试玩，倒数一结束总能看到敌人；首次进关时，软引用指向的敌人类可能还没加载。冷启动时记两个时刻，一次是倒数结束，一次是类变得可用于生成。如果生成失败，把这两个时刻对上，再看该条目是否压根没有加载成功。

## 一条软引用怎样变成能生成的类？

数据表保存软类引用。PreLoadNextWaveEnemies 先清掉上一波的映射，对当前波非空的软引用逐个请求异步加载。每个完成回调拿到类之后，才把“软引用到类”的映射写入缓存。TrySpawnWaveEnemies 后来用 FindChecked 取回它。提前发请求能重叠等待时间，但在完成回调到达之前，这个条目尚未可用。[个人实现 · 按波提交异步请求](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L110-L130) · [个人实现 · 从预加载映射取类](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L154-L163)

使问题容易定位的方法是为当前波记录所需类和已加载的类。在倒数刚归零时，若只缺其中一项，就能立即解释为什么生成入口还不具备完整的数据。把同样的测试放到资源已经加载的情况下跑一次，可验证此前观察到的等待究竟来自准备期，还是某个异步回调。

## 一个慢资源足以暴露什么？

下一波需要 A、B 两种角色，假设开场准许生成时 A 已就绪，B 还差 200 毫秒。个人实现按倒计时从 SpawningNewWave 进入生成流程，没有以“所有本波的必需类已完成”为显式前提。如果执行到读取 B 的条目，FindChecked 所依赖的条件还没成立。这是由代码推得的时序边界，本文没有把它当作一次已复现的设备故障。[个人实现 · 倒计时进入生成](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L51-L73)

## 怎样保住节奏，又能诊断缺失条目？

一种可验证的设计是分别记录每波的必需类集合、成功集合与失败集合，并允许倒数和加载并行。倒数结束且必需类全部成功，才放行生成；请求失败要给关卡流程一个可见结果。用测试替身按 B 先于 A、A 先于 B、B 失败三种顺序触发回调，再记录是否错误开波。这样调长倒数依然可以服务节奏设计，资源条件也有自己的验收依据。

阅读定位为 Survival Game Mode 第 9 节 07:32 至 13:37 附近的预加载流程（字幕至 15:34），以及第 10 节 07:55、13:53 附近的取类和生成（至 19:06）。

