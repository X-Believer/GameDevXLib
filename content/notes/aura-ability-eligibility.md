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

在 Aura 的技能面板里，设想角色升到 6 级后，一项尚未学会的技能图标亮了，装备按钮还是灰的。服务器刚为这项技能创建了一条能力规格，也就是能力系统保留的授予记录，并将它标记为 `Eligible`。等玩家花掉一个技能点，这项技能才会解锁。选定输入槽之后，快捷栏才会显示它。

如果到了 6 级图标仍暗，用同一个能力标签检查服务器有没有授予规格，客户端有没有收到资格更新。图标已经点亮时，再沿着花点和装备操作查下去。

## 条件满足时，新增的是哪一种规格？

更新函数遍历能力资料，跳过没有有效能力标记、等级门槛尚未达到和已经存在规格的条目。对刚满足条件的条目，以 1 级创建规格，先附上 Eligible 状态再授予，随后通知客户端。下一次对同样的等级做更新时，既有规格会被跳过。因而资格更新可以反复发生，同一技能不会因反复打开菜单而多出一份。[个人实现 · 遍历资料并授予资格](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAbilitySystemComponent.cpp#L293-L309)

## 把三个状态当作三个验收点

在测试资料里把一项技能门槛设为 6。角色 5 级时记录其规格是否存在；到 6 级后检查规格和 Eligible 标签；再花第一点查看状态是否变成 Unlocked。随后再次投入点数时，代码才走已经解锁或装备的升级分支。若技能刚亮时能装备，就查按钮依据的状态；若已经花过一点还显示“可学习”，则去检查状态更新是否到达菜单。[个人实现 · 消耗点数改变状态或等级](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAbilitySystemComponent.cpp#L311-L334)

阅读定位为 Spell Menu 第 12 节 03:55 的状态词汇、第 14 节 07:56 附近的资料定义和第 15 节的资格更新（英文字幕至 13:32、12:09、12:33）。
