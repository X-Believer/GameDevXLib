---
title: "Aura（UE5.3 GAS 技能状态与检查点存档实践）"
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

Aura（代码仓库：GAS_Learning_Aura）是 Shuyang Xing 在学习 Stephen Ulibarri 课程期间完成的 UE5.3 C++ RPG 工程。为了直观呈现底层系统交互，本文仅围绕源码中可直接定位的行为进行拆解：当角色在检查点触发存档并重新加载地图后，不仅当前激活或已装备的技能会恢复原貌，那些处于“已解锁但未装备”状态的技能及其等级同样能够准确重建，以此验证技能生命周期与持久化数据的完整闭环。

<span id="从升级到下次读档" aria-hidden="true"></span>

## 技能状态流转与存档边界

随着角色升级并满足特定技能的等级门槛，能力系统组件（ASC）会依据技能配置资料授予对应的 Gameplay Ability Spec，并通过 Gameplay Tag 将其标记为 Eligible（可解锁状态）。玩家消耗技能点后，系统会结合其当前状态推进解锁或提升等级。当角色触发检查点时，存档模块会记录玩家等级、经验值、基础属性及出生点 Tag；同时在权威端遍历当前所有已授予的技能规格，提取每项技能的 Tag、等级、装备槽位、状态标签以及技能类型，打包生成 SaveGame 快照。整个过程明确区分了 PlayerState、ASC 内的运行时动态与 SaveGame 持久化存储之间的职责边界，确保仅凭这些基础数值与标识就能在重进地图后完整还原技能菜单界面。

> **源码阅读补充：** 这里的恢复是重建技能规格、等级、状态与槽位；运行中的技能执行过程并未作为执行栈保存。`FSavedAbility` 还记录 `GamePlayAbility` 类，重建仍依赖对应的技能类与资料资产。

<span id="简历表述" aria-hidden="true"></span>

## 简历核心要点


在 UE5.3 C++ RPG 学习项目中实现 GAS 技能资格判定、解锁与升级逻辑，运用 Gameplay Tags 统一表达技能身份与状态流转。

实现检查点游戏进度与技能配置的持久化存档，清晰划分 PlayerState、ASC 与 SaveGame 之间的数据边界。
