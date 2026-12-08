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

玩家在升级前如果持有 30/100 生命，而升级后生命上限将变为 120，直接在升级瞬间把当前生命填满到当前读到的上限，之后最大生命才刷新，玩家界面上最后可能出现 100/120。出现这类偏差的原因在于当前值与上限值各自更新的时间点并不重合，在某一个时刻读到的各自数值看似合理，合在一起却不是预期结果。

<span id="把应该补满保留到新上限可用" aria-hidden="true"></span>
## 拆分待补满标记并延迟到属性回调

一种做法是在升级逻辑中分别为生命和法力设置独立的待补满标记，而不是立刻修改当前数值。当 `PostAttributeChange` 接收到对应最大值发生变化的回调时，再检查相应的标记是否为真，只有在标记为真时才把当前值设为新的最大值，随后清除该标记。将生命与法力拆成两个标记的好处在于，当生命上限先完成更新时，不会顺便把还在等待法力上限更新的补满意图消耗掉。与此同时，普通装备调整上限时也可以走同一套属性变化回调，而标记的作用正是区分这次变化是否带有升级带来的补满意图。[个人实现 · 升级时设置待补满标记](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAttributeSet.cpp#L218-L235) · [个人实现 · 上限变化时消费标记](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAttributeSet.cpp#L290-L304)

<span id="为什么还要测试这一项上限没变" aria-hidden="true"></span>
## 边界验证：某项上限保持不变时会怎样

在排查和验证时，可以准备三种测试场景：升一级同时提高生命与法力两项上限；只装备提升生命上限的道具；以及升级时其中一项上限保持原值。第三种情况尤其值得留意，因为一旦没有出现预期的上限变化，对应的待补满标记会在何时被清除，直接关系到后续状态是否干净。如果这个标记一直留存，直到下一次装备引起属性变化才被消费，玩家就可能在意外的时间点收到补满。需要说明的是，这种残留与意外补满属于对现有实现逻辑的推导，是否实际发生取决于项目的属性曲线配置以及真实的回调执行顺序。结合 Attribute Points 第 5 节约 04:05 处关于记录补满意图的讨论（字幕截至 14:12）以及用于区分新旧上限的示例数值，在调试时建议同步记录标记设置与清除的先后顺序。
