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

受击动画已经播完了，敌人却依然站在原地没有追上来。遇到这种情况，如果直接去调动画播放速率，往往很难分清究竟是角色“腿没有动”，还是行为树根本就没有发出追踪指令。在 Aura 项目中，面对这类卡顿，排查的第一步不是改动作资源，而是先给观察面板列出三行核心状态：受击标签计数、黑板里的 `HitReacting` 键值，以及移动组件的最大行走速度。



## 从标签数量导出当前事实

从状态流转的底层逻辑来看，播放动画、限制移动与推进 AI 决策属于同一事实下的不同消费端，仅仅观察到受击动作播放结束，并不能推导出移动速度或决策条件也已同步恢复。

在 Aura 的实现中，控制器在拥有敌人时，会先在初始化黑板阶段写入受击状态的初值（将其设为 false）。随后，敌人会注册受击标签添加或移除的监听事件。每当标签数量发生变化，回调函数便会依据 `NewCount` 是否大于零来更新本地的 `bHitReacting` 变量。紧接着，回调会将移动组件的最大行走速度切换为 `0` 或恢复为 `BaseWalkSpeed`，并在确认控制器与黑板都可用时，同步刷新黑板中的 `HitReacting` 布尔值。 [个人实现 · 控制器与黑板初值](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Character/AuraEnemy.cpp#L43-L55) · [个人实现 · 标签监听和移动反馈](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Character/AuraEnemy.cpp#L129-L147)通过这套联动机制，动画表现、物理移动与行为树决策才能响应同一份标签状态事实。



## 如何排除停止原因重叠？

当受击结束但角色仍未恢复追踪时，多个控制逻辑叠加往往会掩盖真实的阻塞点。为了把“行为没选中”和“被选中的行为走不动”这两类问题彻底拆开，可以按以下步骤做对照验证：

1. **单状态基线验证**：在没有任何其他移动限制的前提下，触发一次完整的受击进入与退出，全程记录受击标签计数、黑板 `HitReacting` 以及最大行走速度这三项数值的变化。
2. **多状态叠加复测**：在另一种控制状态同时存在的情况下重复上述受击流程，重点检查受击标签解除后，是否仍有独立的规则在要求角色保持静止。
3. **分叉定位根因**：如果观察面板显示最大行走速度已经恢复，但 AI 始终没有重新选择追踪行动，排查重点应放在黑板键值同步与行为树的条件判断上；反之，如果黑板状态正确且行为树已选中追踪，但最大行走速度依然为零，则需要去排查还有哪些系统在写入移动速度。

在查阅课程与个人代码对照时，相关逻辑的阅读定位在 Enemy AI 第 2 节 11:58 附近的黑板初始化（字幕持续至 15:41），以及第 7 节 05:41 附近的受击条件判断（持续至 18:38）。此外需要注意，个人代码中还存在单独的眩晕状态，它同样会对移动产生约束，具体的状态叠加与恢复策略应在自己的项目里单独核对。
