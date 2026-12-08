---
title: "角色的等级读回来了，为什么技能栏还是空的？"
subtitle: "沿 Aura 的技能快照，把能力身份、等级、槽位和装备状态逐一映射到新建的 AbilitySpec。"
kind: "课程对读"
group: "Aura · Checkpoints"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Aura GAS Checkpoint 存档 技能栏 AbilitySpec GameplayTag FSavedAbility 槽位"
status: "课程字幕与个人实现对读"
related: ["aura-passive-restore"]
sources: [{"label":"个人实现 · 构造技能快照","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Character/AuraCharacter.cpp#L236-L259"},{"label":"个人实现 · 存档结构与判等","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Public/Game/LoadScreenSaveGame.h#L55-L81"},{"label":"个人实现 · 按快照重建规格","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAbilitySystemComponent.cpp#L20-L46"},{"label":"个人学习仓库 · 本章完成提交","url":"https://github.com/X-Believer/GAS_Learning_Aura/commit/9f8ac6a77dc40d6a8787e327fc0abf01c6ff10fb"},{"label":"随课提交 · 第 11 节加载技能","url":"https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/78f19b6ce40621066a7e1cea21c63a8ddc4a0e79"}]
---

试着想象两份存档：同一角色都学会了二级火球，一份把火球放在第一个输入槽，另一份把它卸下。如果存档里只有“火球，二级”，这两个玩家回来以后就会拿到同一套技能栏。

在 Aura 里，角色的能力系统组件持有运行时的技能规格。规格是一次授予产生的记录，保存类和等级，项目还会用标签表达槽位与状态。读档前先分清人物等级、技能等级和技能栏选择三件事。它们会同时出现在界面上，却可能来自不同的恢复步骤。

<span id="从运行中的规格提取玩家做过的选择" aria-hidden="true"></span>
## 从运行中的规格提取选择，并注意唯一性边界

Aura 在保存时先清空本次要写的技能数组，再遍历已经授予的技能。它从规格中取能力标记和等级，用能力资料表查能力类与类型，再取当前槽位、状态。最后得到的是能够重建配置的一条记录。重新快照尤其重要：若玩家刚卸下技能，上次残留的装备状态可能比这次缺少一条记录更难发现。[个人实现 · 构造技能快照](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Character/AuraCharacter.cpp#L236-L259)

FSavedAbility 的判等按能力标记精确匹配，数组用 AddUnique 写入。这个约定适合此项目“一种能力在一份配置中只有一条记录”的模型。若你的道具系统允许两件装备分别授予同一种技能，并各有等级，先明确是合并成一种能力，还是让记录同时区分授予来源。否则第二个来源可能在保存阶段就被合并了。[个人实现 · 存档结构与判等](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Public/Game/LoadScreenSaveGame.h#L55-L81)

以火球为例，保存前记录技能身份和等级，再记录玩家把它设到哪个输入槽。读取时应检查新规格的槽标签与界面显示是否一致。若角色确实有二级火球，图标位置也正确，按键仍不触发，就应继续检查输入标签是怎样找到规格的，而不是再次修改角色等级。

<span id="重新授予后原本的按键还知道找谁吗" aria-hidden="true"></span>
## 重新授予后，按键绑定与跨版本迁移

读档端使用保存的类与等级创建新的规格，再加回槽位和状态标签。主动能力走 GiveAbility。旧进程里的规格句柄可以消失，输入使用的标签关系仍然能够在新规格上恢复。程序设计上的代价是，存档所指的类和标记在后续版本中需要有明确的迁移办法。[个人实现 · 按快照重建规格](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAbilitySystemComponent.cpp#L20-L46)

建议依次保存“一级已解锁且未装备”“二级已装备到槽 A”“二级已改到槽 B”三份状态。每次重启后分别检查等级、图标位置、按 A 和按 B 的效果。只查技能栏中是否有火球，会看漏输入仍绑定到旧槽的情况。

阅读定位为 Checkpoints 第 10 节 07:19 至 13:37 附近的字段收集（字幕至 14:46），以及第 11 节 13:30 附近的加载入口（字幕至 29:42）。
