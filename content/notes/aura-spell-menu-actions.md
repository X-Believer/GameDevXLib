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

<span id="用一张小表描述当前菜单" aria-hidden="true"></span>
## 拆分投入点数与装备槽位的判定边界

玩家在法术或技能菜单里把最后一点可用点数花掉之后，继续投入点数的按钮理应停用，但把已经学会的能力放进快捷栏仍然是一项合理的常规操作。如果界面控制器只维护一个共用的“能否操作”状态开关，这两个彼此独立的意图就会被捆绑在一起，出现点数归零时连已解锁能力也无法装备的尴尬。

从菜单控制器的实际处理来看，投入点数消耗的是点数资源，而选择装备槽改变的是已学能力在快捷栏上的放置位置，两者中只有前者依赖剩余点数余额。在个人实现的做法中，应为两个操作各自保留独立的可用性判断，而不是让点数状态替装备状态做决定。[个人实现 · 依据状态和点数决定按钮](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/UI/WidgetController/SpellMenuWidgetController.cpp#L173-L203)

| 当前状态 | 还可投入点数 | 可选择装备槽 |
| --- | --- | --- |
| Locked | 否 | 否 |
| Eligible | 仅当剩余点数大于零 | 否 |
| Unlocked | 仅当剩余点数大于零 | 是 |
| Equipped | 仅当剩余点数大于零 | 是 |

这张对照表反映的是界面层依据能力状态与剩余点数所呈现的可视状态，实际的能力授予与属性修改仍需沿着 ASC 单独进行验证。在课程定位上，按钮状态可对照第 20 节 25:29 附近（字幕至 39:21），选中项与点数变动可对照第 21 节 09:01（至 12:14），实际点数消费则可对照第 22 节 16:50 附近（至 29:55）。

<span id="不重新点击图标按钮能自己更新吗" aria-hidden="true"></span>
## 让菜单在不重选图标的情况下同步按钮与描述

在个人实现中，菜单控制器可以订阅技能点变更事件，把最新的点数写入控制器状态，随后结合当前选中的能力状态重新计算两个按钮的可用性并同步更新描述文本。如果界面必须先切换一次选中项才会刷新按钮，通常值得优先检查技能点变更回调是否走到了同一个重算入口。[个人实现 · 点数变更时重算选中项](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/UI/WidgetController/SpellMenuWidgetController.cpp#L43-L60)

若要排查这套联动是否顺畅，可按以下假设场景做一次自检：

* 先选中一项已解锁的能力，在保持该能力处于选中状态的前提下将可用点数从 1 降为 0，观察“投入点数”按钮是否熄灭、装备操作是否仍可保留。
* 再换成一项满足资格但尚未解锁的能力重复上述点数变化，核对此时装备操作是否依然不可用。
