---
title: "技能点变成零，为什么装备按钮还应该亮着？"
subtitle: "把技能状态与剩余点数交叉成一张小表，用实际代码说明按钮怎样随选择和点数变化更新。"
kind: "课程对读"
group: "Aura · Spell Menu"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Aura SpellMenu ShouldEnableButtons Eligible Unlocked Equipped 技能点 UI 状态表"
status: "课程字幕与个人实现对读"
related: []
sources: [{"label":"个人实现 · 依据状态和点数决定按钮","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/UI/WidgetController/SpellMenuWidgetController.cpp#L173-L203"},{"label":"个人实现 · 点数变更时重算选中项","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/UI/WidgetController/SpellMenuWidgetController.cpp#L43-L60"},{"label":"随课提交 · 第 20 节","url":"https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/3205c2d5d9505cdf1d2e60834acdb1be18df3e06"},{"label":"随课提交 · 第 21 节","url":"https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/c75433479d47a527037253ae1b1ba13849ea8ecf"},{"label":"随课提交 · 第 22 节","url":"https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/baa579d54884550130b5c6dd76e07c4f2f8f60a3"},{"label":"个人仓库 · 本章完成提交","url":"https://github.com/X-Believer/GAS_Learning_Aura/commit/d759fa38a0d8b003a24eac91e757534f4c9db4ef"}]
---

刚用完最后一点技能点，升级按钮自然要熄灭，但玩家仍应能把学会的法术放进快捷栏。若界面只有一个“能否操作”的开关，这两个意图就会被锁在一起。

## 用一张小表描述当前菜单

| 当前状态 | 还可投入点数 | 可选择装备槽 |
| --- | --- | --- |
| Locked | 否 | 否 |
| Eligible | 仅当剩余点数大于零 | 否 |
| Unlocked | 仅当剩余点数大于零 | 是 |
| Equipped | 仅当剩余点数大于零 | 是 |

这张表来自 ShouldEnableButtons 的分支。一个按钮消费资源，另一个按钮改变已学技能的放置方式。技能点只有在决定前者时才有用。[个人实现 · 依据状态和点数决定按钮](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/UI/WidgetController/SpellMenuWidgetController.cpp#L173-L203)

## 不重新点击图标，按钮能自己更新吗？

个人实现订阅技能点变更，把新值写入菜单控制器，再用当前选中能力的状态重算两个按钮，同时更新描述。可以先选中一项已解锁技能，让点数在仍选中时从 1 变为 0，观察“投入点数”熄灭、装备保留；再换成有资格但未解锁的技能重复。若必须切换一次选中项才能刷新，优先检查点数回调是否经过同一个重算入口。[个人实现 · 点数变更时重算选中项](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/UI/WidgetController/SpellMenuWidgetController.cpp#L43-L60)

阅读定位为第 20 节 25:29 附近的按钮状态（字幕至 39:21）、第 21 节 09:01 的选中项与点数（至 12:14），以及第 22 节 16:50 附近的实际消费（至 29:55）。这张表说明 UI 的可视状态，实际能力授予与修改还应沿 ASC 单独验证。
