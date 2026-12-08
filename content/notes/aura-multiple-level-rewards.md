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

想象玩家交完任务，HUD 只弹了一次升级效果，角色却一口气连升了两级。这时候单看动画播放次数，根本说明不了两次升级的奖励是不是都到账了；偏偏最容易漏发或取错的索引边界问题，在每次只升一级的常规测试里又很难暴露出来。

<span id="先固定奖励行的含义" aria-hidden="true"></span>
## 固定奖励行语义与跨级累计

在给出的实现思路里，程序先把新增经验加到现有经验上算出新等级，再用新等级减去原等级得到跨过的级数；如果角色从 3 级升到 5 级，循环查询的是第 3 行和第 4 行，这里的行号表示“离开该级时领取奖励”。

一旦策划表按“达到该级时发奖励”来填，表格单看很顺眼，实际发放却会整体错一位，而最后分别累加属性点和技能点的方式也让两种奖励不必绑定同一套成长曲线。[个人实现 · 从经验差算升级数并累计奖励](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/AuraAttributeSet.cpp#L206-L235) · [个人实现 · 按等级取奖励行](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Character/AuraCharacter.cpp#L140-L154)

<span id="用不同数值才能抓住错位" aria-hidden="true"></span>
## 用非均等测试数据与拆单对照校验

要抓住行号错位，测试数据就不能各行都填一样的数，否则就算查错了行也可能蒙混过关；假设第 3 行填 2 属性点和 1 技能点，第 4 行填 5 属性点和 3 技能点，从 3 级升到 5 级就应当分别多出 7 点属性点和 4 点技能点。

在此基础上，还可以把同一笔大额经验拆成两笔，让角色走过完全相同的等级门槛，再把分批拿到与一次拿到的最终点数和累计经验放在一起比对，排查是否存在隐藏差异；相关字段与升级流程可对照第 12 节 11:07 附近（字幕至 21:56）及第 2 节 10:03 附近（至 16:10）的门槛判断，上述示例数值仅用于验证索引语义，并非平衡配置。
