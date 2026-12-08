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

当玩家在 Aura 中点击地面时，能力任务需要把鼠标命中的目标数据传给服务器，服务器拿到这次施放对应的落点才能推进后续逻辑。如果目标数据包在服务端任务启动前就已经抵达，只监听后续事件的逻辑可能会一直空等。

连续触发两次同一种能力时，两次施放可能共用同一份能力规格，而激活预测键用来区分每一次激活。因此排查某次点击的坐标是否生效时，需要回到对应那次激活的缓存条目里核对。下面分别看监听先就位与数据先就位这两种顺序，以及它们怎样汇合到同一套处理流程。

<span id="当监听者先就位" aria-hidden="true"></span>
## 监听先就位与缓存探测

对于非本地控制的角色，能力任务会先用规格句柄和激活预测键注册目标数据委托，随后调用 `CallReplicatedTargetDataDelegatesIfSet`。如果此时缓存里还没有数据，这次检查不会触发委托，任务便记录自己处于等待远端玩家数据的状态；等后续目标数据到达时，已经建立的绑定就能直接接手处理。[个人实现 · 绑定、检查缓存与等待](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AbilityTasks/TargetDataUnderMouse.cpp#L14-L32)

<span id="当数据先就位" aria-hidden="true"></span>
## 数据先就位与统一回调

换一种到达顺序：目标数据在任务激活之前就已经写入缓存。任务在激活阶段依然需要完成委托注册，但紧接着的缓存检查会立刻用已存数据触发对应委托，任务也就不需要进入等待状态。

无论哪一种顺序，两条路径最终都会走到同一个回调中。该回调先按当前规格与激活键消费缓存中的这份数据，再判断任务是否仍应向自身的监听者广播并把数据转发出去。消费缓存结束的是当前这一次待处理数据的生命周期，后续施放仍会使用各自的键与载荷。[个人实现 · 绑定、检查缓存与等待](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AbilityTasks/TargetDataUnderMouse.cpp#L14-L32) · [个人实现 · 消费并广播](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AbilityTasks/TargetDataUnderMouse.cpp#L60-L68)

![两条时间线分别从注册委托和缓存数据开始，都到达消费并广播。](/labs/archive-figures/aura-target-arrival-order-zh.svg)

<span id="怎样在不依赖偶然网络抖动的情况下验证" aria-hidden="true"></span>
## 不依赖网络抖动的时序验证与定位

要稳定验证这两种时序，可以为测试替身准备“存入目标”和“注册接收者”两个操作，并手动交换它们的执行先后。分别记录对应激活收到的地面坐标以及回调触发次数，两种次序下都应当只收到一次；随后再以不同的激活键写入第二份目标数据，检查它不会唤醒原先的等待者。

如果测试中只有“监听先注册”能够通过，就应回头检查注册完成后的缓存探测逻辑。这套练习核对的是时序契约本身，完成之后再进入 PIE 对照真实客户端的日志会更有针对性。在课程定位上，Ability Tasks 第 5 节约 02:10 至 05:29 讨论了相关先后顺序（字幕延续至 06:09），第 7 节约 04:04、06:57 与 09:09 附近则进一步涉及缓存、回调和消费（字幕延续至 16:11）。[随课提交 · 第 7 节接收目标](https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/04b42850529345f1d8a59b0ad4b59887852a8130)
