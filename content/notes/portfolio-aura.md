---
title: "Aura｜GAS 角色成长与检查点存档"
subtitle: "串联 RPG 的技能解锁、槽位与等级，再把成长进度从运行时对象写入存档。"
kind: "项目索引"
group: "作品集"
status: "仓库索引"
categories: ["portfolio","engine","source"]
sourceAuthors: ["Shuyang Xing","Stephen Ulibarri"]
keywords: ["GAS_Learning_Aura","UE 5.3","C++","GAS","Gameplay Tags","PlayerState","SaveGame","序列化"]
sources: [{"label":"GAS_Learning_Aura","url":"https://github.com/X-Believer/GAS_Learning_Aura"},{"label":"升级资格与技能状态","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAbilitySystemComponent.cpp#L293-L334"},{"label":"检查点的进度和技能快照","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Character/AuraCharacter.cpp#L212-L260"},{"label":"存档数据结构","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Public/Game/LoadScreenSaveGame.h#L55-L81"}]
related: ["shuyang-projects","aura-ability-eligibility","aura-save-ability-loadout","aura-checkpoint-transform"]
---

在这个 UE 5.3 RPG 课程工程里，角色在检查点保存后，重新进入地图仍应拥有原来的技能等级和装备槽位。这个问题把两部分代码连到了一起，一部分管理 GAS 中的技能状态，另一部分把需要长久保留的信息写到存档。

## 从升级到下次读档

角色满足等级要求时，Ability System Component 根据技能资料授予规格并标记可解锁状态。消耗技能点时，代码按当前状态推进解锁或提高等级。检查点保存把玩家等级、经验、属性和出生点标记写进 SaveGame，并由权威端从技能规格提取技能 Tag、等级、槽位、状态和类型。读这段代码时可以拿「技能已解锁但暂未装备」做例子，判断哪些字段必须保留，才能让读档后的技能菜单还原同一个状态。

## 简历表述

- 在 UE 5.3 C++ RPG 学习项目中实现 GAS 技能资格、解锁和升级流程，以 Gameplay Tags 表达身份和状态。
- 实现检查点进度与技能配置存档，梳理 PlayerState、Ability System Component 与 SaveGame 之间的数据边界。
