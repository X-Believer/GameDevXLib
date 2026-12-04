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

同一个玩家先后击败两名不同等级的敌人，拿到的经验可以不同。玩家升级后再打同样的敌人，敌人的基础奖励仍由它自己的配置决定。跟着这一次击杀读源码时，先从被击败的敌人拿到奖励数值，再沿攻击来源找到应该收到经验的角色。

## 两个角色分别提供什么？

SendXPEvent 从目标角色取得职业与等级，用这两个量查询对应职业的奖励曲线。随后把算出的经验放进事件载荷，发给来源角色。事件使用 IncomingXP 标签。等本项目的监听能力与效果把它转成临时属性后，处理函数先读出本次数值，再清零这个临时槽，最后进入角色累计经验和升级计算。每一步的数据所有者都不同。[个人实现 · 查奖励并发给来源角色](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAttributeSet.cpp#L324-L337) · [个人实现 · 依据职业及等级计算奖励](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAbilitySystemLibrary.cpp#L147-L156) · [个人实现 · 消费临时经验量](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAttributeSet.cpp#L201-L214)

## 用两个变化判断哪一栏写反了

让同一玩家对两个职业或等级不同的目标触发奖励，同时打印目标职业、目标等级、事件数值和接收者。预期接收者相同，奖励可以不同。再让两个玩家分别完成同类目标，预期查到的奖励一致，接收者不同。若查表值正确、HUD 却完全不变，就沿事件监听和临时属性消费继续查，无须先改奖励曲线。

阅读定位为第 6 节 04:35 附近的职业奖励数据、第 7 节 00:53 附近的临时属性、第 9 节 04:23 附近的事件构造（英文字幕分别至 16:35、04:13、14:39）。例子只涉及该课程的单一来源奖励路径，组队分摊属于另一套设计。
