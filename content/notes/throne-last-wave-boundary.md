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

在游戏关卡里，屏幕弹出“最终波”的提示与正式判定玩家“通关”，字面上看似只差几步，实则隔着一整轮战斗与结算周期。验证波次状态机是否严密，最好的办法就是配置一张波次序号从 1 开始、且总共只有 1 波敌人的测试地图。在这样的单波关卡中，第 1 波既是起始波也是最终波，两个关键状态节点的触发时机必须泾渭分明。

<span id="先写出只有一行的表" aria-hidden="true"></span>

## 单波配置下的状态边界与严格大于判定

针对基于数据表的波次管理系统，一份个人参考实现展示了如何通过行数量与当前波次序号来驱动流程。该实现直接读取 DataTable 的总行数作为关卡总波数；而在加载具体波次配置时，代码会将字符串 `Wave` 与当前波次序号拼接，以此作为行名去表中检索对应数据。 [个人实现 · 初始化与总波数](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L35-L45)

如果将这套逻辑应用于只有 `Wave1` 这一行数据的配置表，关卡初始化时，当前波数与总波数均为 1。此时，游戏逻辑应当正常开启第 1 波的战斗，并可以在这一阶段向玩家展示“最终波”提示，而绝非直接结算。只有当玩家消灭敌人并走完波次结束后的结算等待流程，系统才会将当前波数递增至 2。随后，系统以“当前波数大于总波数”作为全部波次完成的判断条件，此时 2 大于 1 成立，关卡才算真正通关。 [个人实现 · 结算后递增并检查](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L76-L108)

<span id="为什么既要检查表的数量也要检查键" aria-hidden="true"></span>

## 行数校验之外的键名约定风险

仅仅依赖数据表的行数来推进波次，在实际的关卡配置协作中存在隐蔽的断裂点。如果一张原本包含两波敌人的配置表，其行名从规范的 `Wave1`、`Wave2` 被修改为 `Wave1`、`Boss`，数据表的总行数依然是 2。

在实机运行中，第一波能够正常加载并打完，最后一名敌人处理完毕后也会正常进入第一波的结束候选与结算等待；但等待结束、`CurrentWaveCount` 递增至 2 并尝试读取下一波配置时，代码依然会按固定规则去拼接并查找 `Wave2`，最终因找不到对应行名而读取失败。如果项目希望允许关卡策划自由命名行名（例如直接使用 `Boss` 作为波次标识），另一种可行设计是在配置中显式维护一个有序的行句柄列表，在运行时改用列表下标按顺序索引波次数据。 [个人实现 · 波次行名的生成与校验](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L133-L141)

<span id="给最终波提示和结算分别设验收点" aria-hidden="true"></span>

## 拆解提示与结算的验收节点

为了避免波次状态机的边界漏洞在常规测试中被掩盖，建议为“最终波提示”与“关卡胜利结算”分别建立独立的验收检查点，并结合单波表与双波表进行对照验证：

* **单波配置表验证**：使用仅含 1 行数据的配置表运行关卡，重点记录“进入第 1 波”“清空最后一个敌人”以及“结算等待结束”这三个时间节点。验收时需确认“最终波”提示在进入第 1 波时准确触发，而胜利状态必须等到结算等待完全结束后才出现。
* **双波配置表验证**：使用包含 2 行数据的配置表执行相同流程，核心在于观察第 1 波结算完毕后，系统能否顺利衔接并读取到 `Wave2` 的配置。在测试过程中，不能只盯着最终的胜利画面，否则即便中间跳过了某个波次，也很容易被误判为测试通过。

在参考资料的上下文定位上，Survival Game Mode 课程的第 4 节 05:54 附近（字幕持续至 07:22）演示了行名的拼接配置，第 5 节 10:07 附近（至 11:24）探讨了结束边界的判定，第 15 节 04:58 附近（至 07:27）则涉及最终波提示的触发逻辑；而个人仓库最终采用的结束条件比较符，可在对应的第二处源码引用中查阅。
