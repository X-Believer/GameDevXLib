---
title: "敌人倒下时，经验值该查谁的数据、发给谁？"
subtitle: "沿目标职业、目标等级、奖励事件和 IncomingXP 区分奖励来源与领取角色。"
kind: "课程对读"
group: "Aura · Experience and Leveling Up"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Aura 经验奖励 GameplayEvent IncomingXP 击败奖励 职业 等级"
status: "课程字幕与个人实现对读"
related: []
sources: [{"label":"个人实现 · 查奖励并发给来源角色","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAttributeSet.cpp#L324-L337"},{"label":"个人实现 · 依据职业及等级计算奖励","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAbilitySystemLibrary.cpp#L147-L156"},{"label":"个人实现 · 消费临时经验量","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAttributeSet.cpp#L201-L214"},{"label":"随课提交 · 第 6 节","url":"https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/ce12b0424b93f75c854130754482ace099eb2e66"},{"label":"随课提交 · 第 7 节","url":"https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/4880f0ff704f3fa4e99bb603b68f1631b880ee27"},{"label":"随课提交 · 第 9 节","url":"https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/b438affa3175305a866a67cb57b49ed77ed9a3c0"},{"label":"个人仓库 · 本章完成提交","url":"https://github.com/X-Believer/GAS_Learning_Aura/commit/18a2b3501cf558f6480d141b33fb8c4fa6ef5d61"}]
---

想象同一个玩家先后击败两名等级不同的敌人：拿到的经验值可以不同。随后这名玩家升了级，再去打同类型且同等级的敌人，敌人的基础奖励依然由它自身的配置决定。顺着单次击杀读源码时，先从被击败的敌人处取出奖励计算所需的数据，再沿着攻击来源找到应当接收经验的角色。这一套检查针对的是该课程的单一来源奖励路径；若涉及组队分摊，则需要另一套规则。

<span id="两个角色分别提供什么" aria-hidden="true"></span>

## 角色分工与经验流转路径

在经验值与升级相关的实现中，被击败的目标角色与发动攻击的来源角色各自承担不同的职责。被击败的角色提供用于核算奖励的数据，而攻击来源则决定哪一个角色最终获得这份经验。[个人实现 · 查奖励并发给来源角色](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAttributeSet.cpp#L324-L337)

具体执行时，`SendXPEvent` 会先从目标角色获取职业与等级，并用这两个数值去查询对应职业的经验奖励曲线。算出奖励数值后，该函数把经验值写入事件载荷，并将带有 `IncomingXP` 标签的事件发送给来源角色。[个人实现 · 依据职业及等级计算奖励](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAbilitySystemLibrary.cpp#L147-L156)

事件到达接收方后，本项目的监听能力与对应效果会把载荷转换为临时的 `IncomingXP` 属性。处理函数在更新角色的累计经验与等级之前，会先读取该临时槽位中的数值并将其清零。每一步的数据所有者并不相同，目标角色提供奖励依据，攻击方角色接收事件并结算成长。[个人实现 · 消费临时经验量](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAttributeSet.cpp#L201-L214)

<span id="用两个变化判断哪一栏写反了" aria-hidden="true"></span>

## 独立变量排查与定位参考

要判断哪一栏数据或哪一端逻辑写反，可以让同一名玩家分别对两个职业或等级不同的目标触发奖励，同时打印目标职业、目标等级、事件数值与接收者。在这样的对照下，接收者应当保持一致，而奖励数值可以发生变化；反过来，让两名玩家分别击败同类目标时，查表得到的奖励应当相同，但接收者会变成不同角色。

如果查表数值已经正确，但界面上的经验条（HUD）却完全没有变化，建议沿着事件监听以及临时属性消费链路继续排查，而不必急着先修改奖励曲线。在《经验值与升级》课程中，第 6 节约 `04:35`（英文字幕至 `16:35`）附近说明职业奖励数据，第 7 节约 `00:53`（英文字幕至 `04:13`）附近说明临时属性，第 9 节约 `04:23`（英文字幕至 `14:39`）附近说明事件构造。
