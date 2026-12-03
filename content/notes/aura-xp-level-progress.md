---
title: "总经验一直增长，升级时进度条为什么会重新从零开始？"
subtitle: "用相邻累计门槛求出本级区间，区分等级查找与 HUD 的归一化进度。"
kind: "课程对读"
group: "Aura · Experience and Leveling Up"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Aura XP 等级经验 进度条 阈值 LevelUpInfo HUD 归一化"
status: "课程字幕与个人实现对读"
related: []
sources: [{"label":"个人实现 · 按累计经验查等级","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/Data/LevelUpInfo.cpp#L6-L25"},{"label":"个人实现 · 相邻阈值计算进度","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/UI/WidgetController/OverlayWidgetController.cpp#L88-L107"},{"label":"随课提交 · 第 2 节","url":"https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/034289d3ca474f7bcb4232437474dac6d55d8b14"},{"label":"随课提交 · 第 10 节","url":"https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/b6339559413b7ebc76564241dd9081cce8dfa4a3"},{"label":"个人仓库 · 本章完成提交","url":"https://github.com/X-Believer/GAS_Learning_Aura/commit/18a2b3501cf558f6480d141b33fb8c4fa6ef5d61"}]
---

如果从 100 经验升到 101，进度条一下从接近满变得只剩一小截，这未必是 UI 丢了数据。角色保存的是累计经验，槽里显示的是当前等级区间的完成比例，两者在跨过门槛时自然有不同形状。

## 用一行算式复核屏幕上的长度

假设当前等级区间是 100 至 260，总经验为 140。本级已经取得 40，还需要完成的整个区间是 160，进度应为 25%。若直接把 140 除以 260，会得到约 54%，在门槛处也不会正确归零。个人实现先通过 FindLevelForXP 求当前等级，再分别取本级与上一级的累计要求，相减后转换为浮点数相除。[个人实现 · 按累计经验查等级](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/Data/LevelUpInfo.cpp#L6-L25) · [个人实现 · 相邻阈值计算进度](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/UI/WidgetController/OverlayWidgetController.cpp#L88-L107)

## 边界比“看起来差不多满”更值得测

给同一段门槛输入 99、100、101，检查升级是否在等于阈值时发生，以及新一级刚开始时的比例。再检查数据表是否单调递增：连续两个相同门槛会让区间长度为零。还应单独设计满级显示，因为最终一级是否有下一段目标取决于项目配置。查找函数对数组尾部有自己的停止规则，不能仅凭普通等级的结果断言终点表现也正确。

阅读定位为第 2 节 10:03 附近的等级查找（字幕至 16:10）和第 10 节的 HUD 进度显示（至 14:50）。100、260 是本站选取的例子，便于检算，并非该项目实际门槛。
