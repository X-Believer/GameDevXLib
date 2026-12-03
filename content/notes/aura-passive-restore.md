---
title: "读档后被动技能图标还在，光环为什么没亮？"
subtitle: "沿授予、激活、Niagara 表现三条线检查同一份被动能力记录，找出晚绑定的组件能观察到什么。"
kind: "课程对读"
group: "Aura · Checkpoints"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Aura GAS Passive Niagara 被动技能 读档 GiveAbilityAndActivateOnce 生命周期 状态同步"
status: "课程字幕与个人实现对读"
related: ["aura-save-ability-loadout"]
sources: [{"label":"个人实现 · 按能力类型和状态授予","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAbilitySystemComponent.cpp#L20-L46"},{"label":"个人实现 · 组件注册与补查","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/Passive/PassiveNiagaraComponent.cpp#L16-L37"},{"label":"个人实现 · 按装备标记点亮","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/Passive/PassiveNiagaraComponent.cpp#L55-L65"},{"label":"个人学习仓库 · 本章完成提交","url":"https://github.com/X-Believer/GAS_Learning_Aura/commit/9f8ac6a77dc40d6a8787e327fc0abf01c6ff10fb"},{"label":"随课提交 · 技能及被动表现恢复","url":"https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/78f19b6ce40621066a7e1cea21c63a8ddc4a0e79"}]
---

玩家说“我的光环在读档后消失了”。可以先问一个很省时间的问题：角色的被动效果也消失了，还是只有画面里的粒子没有出现？一枚图标、一份正在运行的技能和一个 Niagara 组件由不同代码负责。

## 先检查技能该不该运行

个人实现按保存的类型和状态选择授予方式。已装备的被动进入 GiveAbilityAndActivateOnce；已学会、未装备的被动只进入 GiveAbility。对于后一种配置，技能菜单里看得到、人物身上没有光环，恰恰符合预期。测试时先把技能类型、装备状态与实际激活结果记在同一行。[个人实现 · 按能力类型和状态授予](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAbilitySystemComponent.cpp#L20-L46)

## 如果技能已经在运行，谁负责点亮画面？

被动 Niagara 组件在 BeginPlay 尝试获取能力系统组件（ASC）。ASC 已可用时，先订阅以后可能发生的表现变化，再执行 ActivateIfEquipped；尚未可用时，则等角色通知 ASC 注册后再做这两步。补查函数会看初始能力是否已经给出，也会按自己的 PassiveSpellTag 读取装备状态。这样，即使某次激活早于画面组件注册，组件仍有机会从现有状态决定初始外观。[个人实现 · 组件注册与补查](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/Passive/PassiveNiagaraComponent.cpp#L16-L37) · [个人实现 · 按装备标记点亮](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/Passive/PassiveNiagaraComponent.cpp#L55-L65)

## 试着交换两条初始化路径

准备同一技能的“已装备”和“已解锁未装备”两个存档。针对每个存档，在能力授予、组件注册和 ActivateIfEquipped 三处打日志。把能力是否已就绪、标记是否匹配、粒子是否激活都记下来，再按时间排序。如果补查发生时能力还没准备好，下一步要查的是后续哪一个通知负责刷新这块表现。若数据判断已经正确，再去检查粒子资产，就能少绕一圈。以上是建议的复核步骤。

阅读定位为 Checkpoints 第 11 节英文字幕。06:23 附近区分被动的授予，22:56 至 26:57 附近讨论激活表现，字幕末条至 29:42。本文专门追踪表现初始化；存档字段另见同组的技能栏文章。

