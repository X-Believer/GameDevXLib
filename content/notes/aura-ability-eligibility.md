---
title: "角色达到技能门槛，为什么技能亮了却还不能装备？"
subtitle: "把“满足学习条件”与“已经投入点数”分开，跟踪 Aura 如何为刚达标的技能创建规格。"
kind: "课程对读"
group: "Aura · Spell Menu"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Aura 技能树 资格状态 Eligible Unlocked LevelRequirement GiveAbility 等级门槛"
status: "课程字幕与个人实现对读"
related: []
sources: [{"label":"个人实现 · 遍历资料并授予资格","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAbilitySystemComponent.cpp#L293-L309"},{"label":"个人实现 · 消耗点数改变状态或等级","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAbilitySystemComponent.cpp#L311-L334"},{"label":"随课提交 · 第 12 节","url":"https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/feb9e6a916ad4f76d42347aeb5bd05ade1b2769f"},{"label":"随课提交 · 第 14 节","url":"https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/95423339d0ec77d230e2136d4bc4aeb4d5eca8eb"},{"label":"随课提交 · 第 15 节","url":"https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/c7c1117eff5a070dc26767c3604d784245a77bde"},{"label":"个人仓库 · 本章完成提交","url":"https://github.com/X-Believer/GAS_Learning_Aura/commit/d759fa38a0d8b003a24eac91e757534f4c9db4ef"}]
---

在 Aura 的技能面板里，设想角色升到 6 级后，一项尚未学会的技能图标亮了，但装备按钮还是灰的。此时服务器刚为这项技能创建了一条能力规格（即能力系统保留的授予记录），并将它标记为 `Eligible`。达到资格并不等于已经学会，只有等玩家花掉一个技能点，这项技能才会解锁；随后选定输入槽，快捷栏才会显示它。

如果角色到了 6 级但图标仍暗，可以用同一个能力标签检查服务器有没有授予规格，以及客户端有没有收到资格更新。当图标已经点亮时，再沿着花点和装备操作继续往下查。

<span id="条件满足时新增的是哪一种规格" aria-hidden="true"></span>
## 资格更新如何创建能力规格并避免重复授予

更新函数会遍历能力资料，跳过没有有效能力标记、等级门槛尚未达到以及已经存在规格的条目。对于刚满足条件的条目，系统会以 1 级创建规格，先附上 `Eligible` 状态再授予，随后通知客户端。

下一次对同样的等级再次执行更新时，刚才授予的既有规格会被跳过。因此，资格更新可以反复发生，而同一技能不会因为反复打开菜单而多出一份规格。[个人实现 · 遍历资料并授予资格](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAbilitySystemComponent.cpp#L293-L309)

<span id="把三个状态当作三个验收点" aria-hidden="true"></span>
## 用三个状态节点与两类异常排查流程

在测试资料里把一项技能的等级门槛设为 6，可以在同一局测试中按三个状态节点核对：

* **5 级时**：记录该技能的能力规格是否存在。
* **6 级时**：检查能力规格是否已经出现，以及它是否带有 `Eligible` 标签。
* **花掉第一个技能点后**：查看状态是否变成 `Unlocked`；如果之后再次投入技能点，代码才会走已经解锁或装备的升级分支。[个人实现 · 消耗点数改变状态或等级](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAbilitySystemComponent.cpp#L311-L334)

如果遇到异常情况，可以按现象分别定位。若技能刚亮时就能装备，就去检查装备按钮所依据的状态；若已经花过一个技能点却还显示“可学习”，则去检查状态更新是否送达了菜单。从字幕与参考定位来看，Spell Menu 的第 12 节约 `03:55` 介绍状态词汇（英文字幕至 `13:32`），第 14 节 `07:56` 附近涉及资料定义（英文字幕至 `12:09`），第 15 节对应资格更新实现（英文字幕至 `12:33`）。
