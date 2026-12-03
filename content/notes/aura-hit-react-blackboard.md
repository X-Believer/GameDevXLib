---
title: "受击动作已经结束，AI 为什么可能还没有恢复追踪？"
subtitle: "从 GAS 标签数量追到黑板布尔值与移动速度，分开观察动作表现、移动和决策三条路径。"
kind: "课程对读"
group: "Aura · Enemy AI"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Aura AI HitReacting GameplayTag Blackboard 移动速度 行为树装饰器"
status: "课程字幕与个人实现对读"
related: []
sources: [{"label":"个人实现 · 控制器与黑板初值","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Character/AuraEnemy.cpp#L43-L55"},{"label":"个人实现 · 标签监听和移动反馈","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Character/AuraEnemy.cpp#L129-L147"},{"label":"随课提交 · 第 2 节","url":"https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/69fb31e7aec5ec6ebf48862f5db853924315c139"},{"label":"随课提交 · 第 7 节","url":"https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/21fd0e3683f1f95eaec008eb6dd47d6273f38e88"},{"label":"个人仓库 · 本章完成提交","url":"https://github.com/X-Believer/GAS_Learning_Aura/commit/742e879fb23e9e18f7c463e2b022982c20c58814"}]
---

动画播完了，敌人仍站在原地。直接调播放速率很难区分“腿没有动”和“行为树根本没要求追踪”。在 Aura，可以先给观察面板列三行：受击标签计数、黑板里的 HitReacting、移动组件的最大速度。

## 从标签数量导出当前事实

拥有敌人的控制器初始化黑板时写入受击状态的初值。敌人注册受击标签进入或移除的监听，回调依据 NewCount 是否大于零更新 bHitReacting。它随后将最大行走速度切为 0 或 BaseWalkSpeed，并在控制器与黑板都可用时同步黑板布尔值。动画、移动和决策由此可以响应同一事实；仅看到动画停下，并不能得出其余两项也已恢复的结论。[个人实现 · 控制器与黑板初值](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Character/AuraEnemy.cpp#L43-L55) · [个人实现 · 标签监听和移动反馈](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Character/AuraEnemy.cpp#L129-L147)

## 如何排除停止原因重叠？

先在没有其他限制时测试一次受击的进入和退出，记录三项变化。再在另一种控制状态存在时重复，检查解除受击后，是否仍有独立的规则要求角色停下。若速度已恢复而 AI 没有重新选择行动，去看黑板与行为树条件；若黑板正确、速度仍为零，再查有哪些系统写了移动速度。这个测试能把“行为没选中”和“被选中的行为走不动”拆开。

阅读定位为 Enemy AI 第 2 节 11:58 附近的黑板初始化（字幕至 15:41），以及第 7 节 05:41 附近的受击条件（至 18:38）。个人代码中还存在单独的眩晕状态，具体叠加策略应在自己的项目里单独核对。
