---
title: "一笔经验连升两级，奖励应该查哪两行表？"
subtitle: "逐步计算从旧等级到新等级的奖励区间，检查升级提示和每级属性点、技能点的关系。"
kind: "课程对读"
group: "Aura · Experience and Leveling Up"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Aura 多级升级 奖励区间 属性点 技能点 经验 表索引"
status: "课程字幕与个人实现对读"
related: []
sources: [{"label":"个人实现 · 从经验差算升级数并累计奖励","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAttributeSet.cpp#L206-L235"},{"label":"个人实现 · 按等级取奖励行","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Character/AuraCharacter.cpp#L140-L154"},{"label":"随课提交 · 第 2 节","url":"https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/034289d3ca474f7bcb4232437474dac6d55d8b14"},{"label":"随课提交 · 第 12 节","url":"https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/f197fc9fcedfd461c6be022de023d3a18a5adf5d"},{"label":"个人仓库 · 本章完成提交","url":"https://github.com/X-Believer/GAS_Learning_Aura/commit/18a2b3501cf558f6480d141b33fb8c4fa6ef5d61"}]
---

完成一次任务连升两级，HUD 弹出一次升级效果。玩家真正关心的是两级奖励是否都到账，而不是动画播了几次。最容易漏发的情况，恰好是在普通的一次升一级测试里永远看不见的。

## 先固定奖励行的含义

个人实现用原经验加本次增量求出新等级，减去原等级得到跨过的级数。假设从 3 级升到 5 级，循环查询的是 3 和 4 两行；这里的索引表示“从哪一级离开时领取奖励”。如果策划表按“达到哪一级时发奖励”填写，表看起来合理，实际结果却会整体错一位。代码最后分别累加属性点和技能点，两种奖励不必有相同成长曲线。[个人实现 · 从经验差算升级数并累计奖励](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAttributeSet.cpp#L206-L235) · [个人实现 · 按等级取奖励行](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Character/AuraCharacter.cpp#L140-L154)

## 用不同数值才能抓住错位

设第 3 行提供 2 属性点和 1 技能点，第 4 行提供 5 属性点和 3 技能点。上例应分别增加 7 和 4。如果测试表每行都填 1，即使取错一行也可能通过。还可以把一次大额奖励拆为两笔，让角色经过完全相同的等级边界；比较最终点数与累计经验，确认分批抵达和一次抵达没有隐藏差异。

阅读定位为第 12 节 11:07 附近的奖励字段与升级（字幕至 21:56），以及第 2 节 10:03 附近的门槛判断（至 16:10）。例表用来验证索引语义，不代表作者给出的平衡数值。
