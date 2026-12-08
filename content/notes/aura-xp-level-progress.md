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

当角色经验从 100 点涨到 101 点，屏幕上的经验条有时会从接近满格突然缩回起点附近，这未必说明界面丢了数据。角色底层记录的是累计总经验，而经验条呈现的是当前等级区间的完成比例；两者的变化曲线在跨过升级门槛时本来就不同。

<span id="用一行算式复核屏幕上的长度" aria-hidden="true"></span>

## 用算式核对当前等级的进度比例

假设某段测试区间为 100 至 260 点总经验，角色当前拥有 140 点总经验（100 和 260 为便于手算选取的示例数值，并非项目实际门槛）。这一级内已经累计 40 点，整个等级区间的跨度为 160 点，按比例计算进度应为 25%。如果直接用 140 除以 260，结果大约是 54%，不仅比例偏高，而且在跨过下限时也不会归零。

个人在实现时，可以先调用 `FindLevelForXP` 确定当前所属等级，再分别读取当前等级与上一级对应的累计经验阈值，将两者相减得到区间长度，随后把本级已超出的经验转换为浮点数再做除法 [个人实现 · 按累计经验查等级](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/AbilitySystem/Data/LevelUpInfo.cpp#L6-L25) ·。 [个人实现 · 相邻阈值计算进度](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/UI/WidgetController/OverlayWidgetController.cpp#L88-L107)相关实现与界面呈现可对照第 2 节 10:03 附近的等级查找（字幕至 16:10）以及第 10 节的 HUD 进度显示（至 14:50）。

<span id="边界比看起来差不多满更值得测" aria-hidden="true"></span>

## 边界条件与表尾状态需要单独验证

排查进度条表现时，门槛附近与表尾边界往往比“看起来快满了”更值得重点检查。围绕 100 点门槛分别传入 99、100 和 101 点经验，可以观察升级是否在等于阈值时触发，以及刚进入新等级时的完成比例是否符合预期。

同时还要核对经验表是否保持严格单调递增：如果出现连续两个相同的门槛，区间长度会变成零，除法与显示逻辑都可能受影响。满级状态也应单独处理，因为查找函数在数组末尾有自己的停止规则，而最高等级是否还有下一段目标取决于项目配置，不能仅凭普通等级的测试结果推断终点表现。
