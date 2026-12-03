---
title: "升级以后生命上限变了，为什么回血要等到属性变化时处理？"
subtitle: "沿一次性补满标记，区分“玩家升级”和“新上限已经可读”两个发生时刻。"
kind: "课程对读"
group: "Aura · Attribute Points"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Aura 升级回血 PostAttributeChange MaxHealth MaxMana 时序 派生属性"
status: "课程字幕与个人实现对读"
related: []
sources: [{"label":"个人实现 · 升级时设置待补满标记","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAttributeSet.cpp#L218-L235"},{"label":"个人实现 · 上限变化时消费标记","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAttributeSet.cpp#L290-L304"},{"label":"随课提交 · 第 5 节","url":"https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/05fa47d72ccd71a6d36a0f32cad1e304b2141311"},{"label":"个人仓库 · 本章完成提交","url":"https://github.com/X-Believer/GAS_Learning_Aura/commit/8befb03f403885ff0147accdf6d0c17e91767dc6"}]
---

玩家升级前是 30/100 生命，升级后上限将变为 120。如果先把当前生命填到手上已经读到的最大值，之后上限才刷新，玩家看见的可能是 100/120。问题出在两个数值变化的时刻不同。

## 把“应该补满”保留到新上限可用

个人实现在升级路径中分别给生命和法力设置待补满标记。PostAttributeChange 收到对应最大值变化后，只有标记为真才把当前值设为新的最大值，并清掉该标记。分开两个标记意味着生命先更新时，不会顺便消费还在等待的法力补满。普通装备调整上限也能走进同一个属性回调，标记则记录此次是否有升级带来的特殊意图。[个人实现 · 升级时设置待补满标记](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAttributeSet.cpp#L218-L235) · [个人实现 · 上限变化时消费标记](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAttributeSet.cpp#L290-L304)

## 为什么还要测试“这一项上限没变”？

可以准备三种情况：升一级同时提高两项上限；只装备提升生命上限的道具；升级时其中一项上限保持原值。第三种特别值得观察：若没有发生预期的上限变化，对应标记何时清除？如果它留到之后一次装备变化才被消费，玩家就会在意外时刻补满。这个边界是对现有代码的推导，是否发生取决于项目曲线和实际回调顺序。

阅读定位为 Attribute Points 第 5 节，04:05 附近讨论升级时记录补满意图（字幕至 14:12）。示例数值用于区分新旧上限，建议同时记录设置和消费标记的顺序。
