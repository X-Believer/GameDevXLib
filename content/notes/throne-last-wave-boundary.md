---
title: "只有一波敌人的关卡，什么时候才算通关？"
subtitle: "把波次序号、数据表键与结算时刻放在同一张时间线上，用一行表格发现提前结束的边界错误。"
kind: "课程对读"
group: "Throne · Survival Game Mode"
categories: ["courses","engine","source"]
sourceAuthors: ["Vince Petrelli","Shuyang Xing"]
keywords: "Throne Survival Wave DataTable 波次 通关 条件 边界 行名"
status: "课程字幕与个人实现对读"
related: []
sources: [{"label":"个人实现 · 初始化与总波数","url":"https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L35-L45"},{"label":"个人实现 · 结算后递增并检查","url":"https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L76-L108"},{"label":"个人实现 · 波次行名的生成与校验","url":"https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L133-L141"},{"label":"个人学习仓库 · 本章完成提交","url":"https://github.com/X-Believer/GAS_Learning_Throne/commit/aca1f5629e3ce1efac403dd9b3c1a5e1cad0646b"}]
---

在关卡上显示“最终波”和告诉玩家“你通关了”，只差几个字，中间却隔着一整轮游戏。如果波次从 1 开始，第 1 波也是最后一波的地图，最能分清这两个时刻。

## 先写出只有一行的表

个人实现从 DataTable 的行数取得总波数；取当前配置时，用 Wave 加当前序号拼出行名，再按名查找。所以一张只有 Wave1 的表，开始时当前波数与总数都为 1。此时玩家应该开始第 1 波，可以显示最终波提示。结算等待结束后，逻辑才将当前值增至 2，并以“当前波数大于总数”作为全部完成的条件。[个人实现 · 初始化与总波数](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L35-L45) · [个人实现 · 结算后递增并检查](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L76-L108)

## 为什么既要检查表的数量，也要检查键？

把一张两波的表从 Wave1、Wave2 改成 Wave1、Boss，行数仍是 2。第一波可以正常通过；第二波按规则寻找 Wave2 时就会失败。问题发生在配置和代码的命名约定上。若希望关卡策划可以自由命名，另一种设计是显式维护有序的行句柄列表，然后用列表下标读取。[个人实现 · 波次行名的生成与校验](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L133-L141)

## 给最终波提示和结算分别设验收点

建议用一波表记录“进入第 1 波、清空最后一个敌人、结算等待结束”三个时刻。最终波提示应出现在本波开始时，胜利状态应出现在完成结算后。再用两波表跑同样的测试，检查第 1 波结束后能否读到 Wave2。若只看最后的胜利画面，跳过了一波也容易被误认为通过。

阅读定位为 Survival Game Mode 第 4 节 05:54 附近的行名配置（字幕至 07:22），第 5 节 10:07 附近的结束边界（至 11:24）与第 15 节 04:58 附近的最终波提示（至 07:27）。个人仓库最终的比较符见第二处源码。

