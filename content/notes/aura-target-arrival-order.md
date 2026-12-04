---
title: "目标先到、任务后建，Aura 怎样接住这次点击？"
subtitle: "把同一份目标数据沿两条时间线走一遍，看清注册委托、检查缓存和消费数据的区别。"
kind: "课程对读"
group: "Aura · Ability Tasks"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Aura GAS TargetData 缓存 AbilityTargetDataSetDelegate 等待 事件顺序 预测键"
status: "课程字幕与个人实现对读"
related: ["aura-cursor-target-payload"]
sources: [{"label":"个人实现 · 绑定、检查缓存与等待","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AbilityTasks/TargetDataUnderMouse.cpp#L14-L32"},{"label":"个人实现 · 消费并广播","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AbilityTasks/TargetDataUnderMouse.cpp#L60-L68"},{"label":"个人学习仓库 · 本章完成提交","url":"https://github.com/X-Believer/GAS_Learning_Aura/commit/387489903c7e1df22da534d2edc35bbcc8740046"},{"label":"随课提交 · 第 7 节接收目标","url":"https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/04b42850529345f1d8a59b0ad4b59887852a8130"}]
---

如果在远端任务里只写一句“收到目标数据时叫我”，有一种点击永远等不到：包已经到了，任务才刚开始监听。网络时序很难稳定复现这个顺序，先用两条纸面时间线读代码反而更清楚。

在 Aura 中，操控角色的玩家点一下地面，本地能力任务会把这次命中的位置等信息交给能力系统，并发往服务端。服务端的远端任务需要拿到同一次激活的数据才能继续施放。设想玩家前后点两次不同位置，能力规格可能相同，每次激活却应该使用自己的落点。代码用规格句柄和预测键把数据对应到具体激活。排查某次点击无效时，先确认该激活的数据是否已在服务端缓存，再看任务何时绑定回调。

## 当监听者先就位

对非本地控制的角色，任务用规格句柄和激活预测键注册目标数据委托，随后调用 CallReplicatedTargetDataDelegatesIfSet。此刻缓存为空，调用没有触发委托，任务记录自己正在等待远端数据。之后目标到达时，已经绑定的回调就能接手它。[个人实现 · 绑定、检查缓存与等待](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AbilityTasks/TargetDataUnderMouse.cpp#L14-L32)

## 当数据先就位

换一个顺序：将数据记入缓存，再激活任务。注册委托这一步仍然要做；随后的缓存检查让已有数据立即触发对应委托。任务因此无需进入等待状态。两条路径汇合到同一个回调，先按本次规格与激活键消费缓存，再检查任务能否继续向自己的监听者广播。消费缓存结束的是这一份待处理数据的生命周期；下次施放有自己的键和数据。[个人实现 · 绑定、检查缓存与等待](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AbilityTasks/TargetDataUnderMouse.cpp#L14-L32) · [个人实现 · 消费并广播](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AbilityTasks/TargetDataUnderMouse.cpp#L60-L68)

## 怎样在不依赖偶然网络抖动的情况下验证？

可以给测试替身准备一个“存入目标”和一个“注册接收者”的操作，手动交换执行次序。分别记录对应激活收到的地面坐标及回调次数：两种次序都应收到一次；再以不同激活键放入第二个目标，检查它不会唤醒第一个等待者。若只在监听先注册时成功，就回头检查注册后的缓存探测。这个练习验证的是时序契约，随后才值得进入 PIE 对照真实客户端的日志。

阅读定位为 Ability Tasks 第 5 节 02:10 至 05:29 附近的先后顺序（字幕至 06:09），以及第 7 节 04:04、06:57、09:09 附近的缓存、回调与消费（字幕至 16:11）。[随课提交 · 第 7 节接收目标](https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/04b42850529345f1d8a59b0ad4b59887852a8130)

