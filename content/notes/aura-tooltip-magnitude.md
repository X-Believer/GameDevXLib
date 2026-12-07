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

技能配置调好了，进实战释放也能正常扣除法力，但技能面板里的提示文字却依然写着“消耗 0 法力”。面对这种前后端显示不一致，最容易产生的直觉是 UI 界面可能维护了一套独立的技能配置表，或者读取了旧的数据资产。但在实际排查中，提示系统往往已经精准读到了对应的技能效果，只是它在界面预览阶段问了一个仅凭技能等级无法回答的问题。

<span id="静态数值预览能看见什么" aria-hidden="true"></span>

## 静态预览能从技能效果里读出什么？

在计算面板展示数值时，`GetManaCost` 函数会遍历费用效果中的修改器，寻找与 Mana 对应的属性。一旦命中第一项匹配，它便尝试按当前传入的技能等级读取可静态计算的数值，随后直接结束遍历；同理，冷却时间的预览也是对效果持续时间做静态求值。由于这两个函数的局部结果变量都默认从零开始初始化，且辅助函数本身没有单独向 UI 层返回“求值是否成功”的状态标记，当数值无法在静态环境下算出时，界面拿到的就是默认的零。因此在排查提示显示为零的问题时，需要拆解出三个独立的检查点：确认技能是否配置了对应的效果、检查遍历过程是否命中了正确的属性，以及核实该数值的计算方式是否支持仅凭技能等级取得静态值。[个人实现 · 从效果读取可静态求值的量](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/Abilities/AuraGameplayAbility.cpp#L23-L47)

<span id="面板如何表达扣除方向" aria-hidden="true"></span>

## 扣除方向与运行时上下文的显示陷阱

界面展示逻辑与底层数值修改之间存在表达方向的差异。底层效果修改器在扣除法力时通常会配置为负增量，但面向玩家的文本必须符合自然语言习惯——例如火球术的描述直接提取了费用的绝对值，将其转化为“消耗 12 法力”。 [个人实现 · 火球描述使用当前等级的费用](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/Abilities/AuraFireBolt.cpp#L8-L36)

在排查与验证这类配置时，建议先用随等级变化的静态费用配置做两档不同等级的对照，确认基础读取链路正常后，再将费用切换为依赖运行时上下文的计算配置，并同步记录详情面板的预览值与技能实际应用时的扣除数值。如果产品设计上确实需要在面板中展示依赖运行时状态的动态费用，预览界面就必须接入相应的上下文环境，或者在文案中明确给出触发条件的说明，切忌直接把“暂时无法静态求值”的默认零值当作“免费”展示给玩家。

若需进一步核对具体的实现细节，可参考课程中第 25 节 04:51 附近关于等级描述取值的演示（字幕持续至 12:36），以及第 26 节 13:32 附近关于费用展示与冷却读取的实操（持续至 33:40）。零只是当前预览辅助函数在无法求值时的默认返回结果，涉及复杂计算方式的实战真实消耗，仍需通过效果实际应用端另行核对。
