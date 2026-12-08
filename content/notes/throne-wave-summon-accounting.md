---
title: "召唤物还在场上，为什么系统已经开始结算下一波？"
subtitle: "用一个三只常规敌人加一只召唤物的例子，跟踪本波生成配额与当前在场数量。"
kind: "课程对读"
group: "Throne · Survival Game Mode"
categories: ["courses","engine","source"]
sourceAuthors: ["Vince Petrelli","Shuyang Xing"]
keywords: "Throne 生存模式 敌人召唤 波次 计数 OnDestroyed RegisterSpawnedEnemies"
status: "课程字幕与个人实现对读"
related: []
sources: [{"label":"个人实现 · 登记额外生成的角色","url":"https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L11-L21"},{"label":"个人实现 · 记录成功生成数量","url":"https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L174-L187"},{"label":"个人实现 · 补充与清波判定","url":"https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L190-L209"},{"label":"个人学习仓库 · 本章完成提交","url":"https://github.com/X-Believer/GAS_Learning_Throne/commit/aca1f5629e3ce1efac403dd9b3c1a5e1cad0646b"}]
---

设想这样一个波次场景：系统规定本波刷出 3 只常规敌人，其中一只在战斗中又召出了帮手。设计意图很明确——常规敌人的刷怪配额保持 3 只不变，但玩家必须连同召唤物一起清空才能进入下一波。到了这一步，如果波次管理器里只维护一个笼统的“敌人数量”，就已经无法同时回答“还要不要继续刷怪”和“当前是否满足过关条件”这两个问题。

<span id="这两个计数何时变化" aria-hidden="true"></span>

## 拆分波次配额与在场活跃数

要把刷怪预算和清场条件分开，系统需要维护两组彼此独立但协同工作的计数，并在生成与销毁的不同阶段分别更新。

* **生成常规敌人**：当常规敌人成功生成后，一方面消耗本波的常规生成配额，另一方面计入当前在场的活跃敌人数量。 [个人实现 · 记录成功生成数量](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L174-L187)
* **登记额外召唤物**：战斗中额外召出的角色通过 `RegisterSpawnedEnemies` 登记销毁回调，这一步只增加活跃敌人数，不占用常规配额。 [个人实现 · 登记额外生成的角色](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L11-L21)
* **处理角色销毁**：任一已登记的角色被销毁时，先递减活跃敌人数；随后检查常规配额是否用尽，若仍有剩余则继续尝试补充常规敌人；只有当常规配额已经耗尽，且在场活跃数也归零时，系统才判定本波清理完毕并推进流程。[个人实现 · 补充与清波判定](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L190-L209)

如果对照 Survival Game Mode 课程源码来梳理这条链路，销毁计数逻辑位于第 11 节 03:32 至 04:39（对应字幕至 06:03），配额判断出现在第 12 节 04:06 附近（至 07:51），而召唤物登记则在第 14 节 01:41 至 03:07（至 05:55）完成。

<span id="四次销毁在哪一次结算" aria-hidden="true"></span>

## 四次销毁的演进：清波究竟发生在哪一步？

我们可以用一组具体数值来推演这套小型计数模型的运行过程。假设本波常规配额为 3，场上已经生成了 2 只常规敌人，此时场上又新增了 1 只召唤物。

| 阶段节点 | 累计常规生成数 | 当前在场活跃数 | 触发动作与状态说明 |
| :--- | :--- | :--- | :--- |
| 召唤物登记完成 | 2 | 3 | 召唤物仅推高活跃数，未消耗第 3 个常规配额 |
| 第 1 次销毁 | 3 | 3 | 活跃数先降为 2，因常规配额未满，补出最后 1 只常规敌人 |
| 第 2 次销毁 | 3 | 2 | 活跃数递减，配额已满不再补怪，未满足清波 |
| 第 3 次销毁 | 3 | 1 | 活跃数继续递减，场上仍有 1 个目标存活 |
| 第 4 次销毁 | 3 | 0 | 配额已耗尽且活跃数归零，正式满足清波条件 |

这组数值推演已通过独立脚本完成核对（此处并未运行完整的 UE 实机对局）。反过来说，如果你的游戏规则希望召唤物同样消耗波次总预算，切入点也十分清晰——只需从“登记时修改哪一个计数”这一处逻辑着手调整即可。

<span id="一次登记可否被重复执行" aria-hidden="true"></span>

## 重复登记陷阱：委托去重不等于计数去重

在构建外部调用接口时，另一个值得留意的边界问题是重复登记。个人实现中虽然使用了 `AddUniqueDynamic` 来绑定销毁回调，但活跃敌人数的递增操作却独立写在绑定逻辑之后。

这意味着，如果调用方不小心将同一个实例传入了两次，回调委托本身的去重机制并不能阻止计数器被重复累加。在编写测试用例验证该接口时，建议将以下两种输入分开考察：

1. **传入两个不同的召唤物**：数组长度为 2，期望在场活跃数增加 2。
2. **将同一个召唤物重复登记两次**：数组长度同样为 2，但实际存活的在场人数只应增加 1。

如果接口设计上需要允许调用方安全重试，就必须在递增计数前明确定义用何种对象身份来识别已经登记过的实例。[个人实现 · 登记额外生成的角色](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Gamemodes/ThroneSurvivalGameMode.cpp#L11-L21)
