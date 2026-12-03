---
title: "技能提示写着“消耗 0 法力”，实战为什么却扣了蓝？"
subtitle: "区分按等级静态预览的效果数值与运行时求值，并检查描述为何把费用显示为正数。"
kind: "课程对读"
group: "Aura · Spell Menu"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Aura FireBolt 技能描述 ManaCost Cooldown GetStaticMagnitudeIfPossible 动态数值 富文本"
status: "课程字幕与个人实现对读"
related: []
sources: [{"label":"个人实现 · 从效果读取可静态求值的量","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/Abilities/AuraGameplayAbility.cpp#L23-L47"},{"label":"个人实现 · 火球描述使用当前等级的费用","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/Abilities/AuraFireBolt.cpp#L8-L36"},{"label":"随课提交 · 第 25 节","url":"https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/431fa6bcdd6800cf3ef9b35aaefc4abc9e049cc1"},{"label":"随课提交 · 第 26 节","url":"https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/c52ccdef74fb736f39a5c57e70f01b1319968772"},{"label":"个人仓库 · 本章完成提交","url":"https://github.com/X-Believer/GAS_Learning_Aura/commit/d759fa38a0d8b003a24eac91e757534f4c9db4ef"}]
---

策划调好了技能效果，界面却仍写着零费用。提示文字可能并没有维护一套独立的技能表；它也可能去读了正确的效果，却问了一个在预览时无法回答的问题。

## 静态数值预览能看见什么？

GetManaCost 从费用效果的修改器中寻找 Mana 属性，尝试按传入等级读取可静态计算的数值，并在第一项匹配后结束。冷却预览对效果持续时间也做静态求值。局部结果从零开始，函数没有单独向界面返回“求值成功”的标记。所以在调试提示时，应该分别检查是否有对应效果、是否命中正确属性，以及这种计算是否支持仅凭等级取得值。[个人实现 · 从效果读取可静态求值的量](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/Abilities/AuraGameplayAbility.cpp#L23-L47)

## 面板如何表达扣除方向？

火球描述使用费用的绝对值。对玩家写“消耗 12 法力”很自然，底层效果修改却可能用负增量表达扣除。建议先用随等级变化的静态费用做两档对照，再换成依赖运行时上下文的配置，记录详情预览和实际应用的差异。如果产品需要显示后者，预览界面就需要相应上下文，或者明确显示条件说明，避免把“暂时无法求值”显示为“免费”。[个人实现 · 火球描述使用当前等级的费用](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/Abilities/AuraFireBolt.cpp#L8-L36)

阅读定位为第 25 节 04:51 附近的等级描述取值（字幕至 12:36）与第 26 节 13:32 附近的费用展示、冷却读取（至 33:40）。零是当前帮助函数的默认结果；不同计算方式的实战数值，应通过效果应用端另行核对。
