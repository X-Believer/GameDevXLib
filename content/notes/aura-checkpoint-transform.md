---
title: "当检查点挪动位置时，Aura 如何保留旧存档的激活进度"
subtitle: "用一次真实的检查点读档说明，玩家达成的进度和关卡作者决定的位置可以分别恢复。"
kind: "课程对读"
group: "Aura · Checkpoints"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Aura Checkpoint 存档 ShouldLoadTransform bReached 关卡迭代 LoadActor SaveGame"
status: "课程字幕与个人实现对读"
related: ["aura-per-map-snapshot","looman-savegame-identity"]
sources: [{"label":"个人实现 · 按名匹配与读档顺序","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Game/AuraGameModeBase.cpp#L151-L173"},{"label":"个人实现 · 检查点的恢复策略","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/CheckPoint/CheckPoint.cpp#L32-L42"},{"label":"个人实现 · 碰撞与材质表现","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/CheckPoint/CheckPoint.cpp#L91-L98"},{"label":"个人实现 · 已到达的持久字段","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Public/CheckPoint/CheckPoint.h#L23-L25"},{"label":"个人学习仓库 · 本章完成提交","url":"https://github.com/X-Believer/GAS_Learning_Aura/commit/9f8ac6a77dc40d6a8787e327fc0abf01c6ff10fb"},{"label":"随课提交 · 第 14 节读回世界","url":"https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/55fd2160bcb53e41396a236e03dea3d4b9af5dee"}]
---

设想这样一个开发场景：关卡设计师把同一座检查点石碑往离门更远的方向挪了两米。在这样的调整下，老玩家的通关进度依然应当算作已到达，而旧存档里记录的坐标也不应该把新版关卡布局重新挪回原位。

需要注意的是，下文基于既定代码逻辑推演出的设计设想与机制梳理，而非已经跑通的实测报告。此外，本文仅聚焦于已经摆放在地图中的检查点 Actor 自身如何恢复状态；至于玩家读档后究竟出生在哪个坐标、如何寻找重生点，则属于另一条独立的玩家出生路径，不在本文讨论范围内。

<span id="同一条记录分三步应用" aria-hidden="true"></span>

## 变换与状态分离：为什么旧坐标不会覆盖新布局

在固定提交的实现中，负责恢复关卡物件状态的核心逻辑位于 `LoadWorldState` 中。当加载存档时，系统会遍历当前地图中所有实现了 `USaveInterface` 的 Actor，并利用当前地图键与对象名称（Actor Name）去匹配存档中保存的记录。

一旦匹配成功，`LoadWorldState` 会按固定顺序执行三步恢复操作：

判断变换权限：首先查询目标 Actor 的 `ShouldLoadTransform()` 接口，决定是否允许用存档中记录的旧变换（`Transform`）覆盖当前场景中的摆放。

反序列化字段：将存档字节流中标记为 `SaveGame` 的属性反序列化回该 Actor 实例。

触发读档回调：最后调用 `LoadActor()`，由具体子类根据刚刚恢复的字段执行视觉与物理状态的重建。 [个人实现 · 按名匹配与读档顺序](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Game/AuraGameModeBase.cpp#L151-L173)

对于检查点（Checkpoint）而言，其 `ShouldLoadTransform()` 明确返回 false。这意味着无论旧存档里记录了石碑在 v1 版本的哪个角落，读档时都不会用历史坐标替换设计师在当前关卡里重新摆放的位置。位置归关卡布局管，进度归存档数据管，两者在读取入口处就完成了职责解耦。 [个人实现 · 检查点的恢复策略](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/CheckPoint/CheckPoint.cpp#L32-L42)

<span id="石碑保留哪些变化" aria-hidden="true"></span>

## 仅靠单一布尔值重建石碑的视觉与碰撞状态

从数据结构边界来看，`FSavedActor` 记录里依然保存着对象名称和 `Transform` 信息，而检查点类自身声明为 `SaveGame` 的核心业务字段则是 `bReached`，因此不能把整条存档记录简单理解成只有一个布尔值。至于发光颜色、材质参数以及触发球的碰撞开关状态，这些表现与交互细节都不做单独持久化，而是在读档后直接依据 `bReached` 的状态重新推导出来。 [个人实现 · 已到达的持久字段](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Public/CheckPoint/CheckPoint.h#L23-L25)

所有的表现层与交互层恢复，全部收敛在读档最后一步调用的 `LoadActor()` 回调中。当反序列化完成、`LoadActor()` 被触发时，检查点会直接检查刚刚恢复出来的 `bReached` 值：

若 `bReached` 为 true，说明该石碑在存档时已被激活。

逻辑随即调用发光处理（`HandleGlowEffects`），在内部创建动态材质实例并调整发光参数，让石碑呈现出已激活的亮色外观。

当读档恢复出的 `bReached` 为 true 时，发光处理逻辑会随即将触发球的碰撞启用模式设为 `ECollisionEnabled::NoCollision`（即调用 `Sphere->SetCollisionEnabled(ECollisionEnabled::NoCollision)`），以此彻底关闭检测避免玩家重复激活；这里切换的是碰撞启用模式，而非通道响应。 [个人实现 · 碰撞与材质表现](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/CheckPoint/CheckPoint.cpp#L91-L98)

通过这种方式，存档只需维护最精简的业务状态（是否到达），所有衍生出的材质实例与碰撞关闭动作都在加载瞬间按需重建。

<span id="用一个两版本练习做验收" aria-hidden="true"></span>

## 跨版本回归验证设想与边界说明

为了验证上述机制在版本迭代中的表现，可以设计一组尚未实际运行的跨版本回归测试推演：

场景一：仅调整石碑坐标（预期通过）

在 v1 版本中操控角色触碰检查点使 `bReached` 变为 true 并保存游戏；随后在编辑器中仅将该检查点 Actor 往离门两米处移动，保持地图资源名与该 Actor 的对象名称完全不变。加载 v1 旧存档后，分别检查三项指标：检查点位于移动后的新坐标（验证 `ShouldLoadTransform` 生效）、`bReached` 为 true（验证对象名称匹配与反序列化成功）、触发球碰撞变为 `NoCollision`（验证 `LoadActor` 回调完整执行）。这三项读数分别对应着布局保留、数据还原与交互防重入三个独立的验收项目。

建议对照验证（未实际运行）：另一组预期测试是保持地图资源名与场景位置不变，仅改变检查点在关卡中的实际对象名称（使 `GetFName()` 的返回值发生变化；需注意，仅修改 World Outliner 中的显示标签并不等同于改变底层的 `GetFName()`，且此处不对编辑器批量重命名工具的具体行为作额外假设），随后再加载旧存档，预期将无法按原有的对象名字匹配到该记录。此外，如果将当前关卡另存为新的地图资源，还会进一步改变外层映射所依赖的地图键，导致旧地图名下的存档记录同样无法直接命中。

在课程定位上，Checkpoints 第14节英文字幕约 05:52 处讨论了变换处理，09:50 左右正式加入了 `LoadActor` 逻辑，整节字幕持续至 15:46。如果项目面临长期跨版本迭代、频繁的对象更名或大型地图拆分，则需要引入独立的存档兼容与数据迁移策略——例如为对象分配稳定 ID 可以作为其中的一种实现选项，但既不是唯一办法也非必须同时采用，当前 Aura 课程代码本身也并未实现这套机制。
