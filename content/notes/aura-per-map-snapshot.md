---
title: "跨地图存档时，为什么必须区分“当前地图”与“目的地”？"
subtitle: "读 Aura 的分地图快照，分清“下次在哪里出生”和“这次保存了哪张地图的对象”。"
kind: "课程对读"
group: "Aura · Checkpoints"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Aura 存档 Checkpoints SavedMap WorldName SaveWorldState 地图切换 快照 值拷贝"
status: "课程字幕与个人实现对读"
related: ["aura-checkpoint-transform"]
sources: [{"label":"个人实现 · 当前地图与目的地","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Game/AuraGameModeBase.cpp#L77-L101"},{"label":"个人实现 · 序列化与替换地图记录","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Game/AuraGameModeBase.cpp#L102-L130"},{"label":"个人实现 · 按值返回地图记录","url":"https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Game/LoadScreenSaveGame.cpp#L6-L18"},{"label":"个人学习仓库 · 本章完成提交","url":"https://github.com/X-Believer/GAS_Learning_Aura/commit/9f8ac6a77dc40d6a8787e327fc0abf01c6ff10fb"},{"label":"随课提交 · 第 13 节世界状态快照","url":"https://github.com/DruidMech/GameplayAbilitySystem_Aura/commit/1e243b5b7d35c922a47be4637b713310f9fba607"}]
---

在 Unreal Engine 开发中，处理跨关卡（Cross-Level）的持久化存档是一个常见但极易混淆状态边界的环节。假设这样一个典型场景：玩家在村庄（Village）刚刚开启了通往地牢（Dungeon）的入口机关，程序随后准备从村庄切换至地牢。此时触发存档，如果混淆了“正在保存状态的地图”与“即将前往的地图”，就会导致整个关卡的状态数据错乱。

<span id="目的地和当前地图各管一件事" aria-hidden="true"></span>

## 状态写入与加载目标的职责隔离

在上述切换瞬间，两张地图承担着截然不同的职责：

当前地图（村庄）：是本次需要记录世界持久状态的载体。玩家刚刚开启的入口机关状态，必须归档在村庄名下。

目的地图（地牢）：是存档头部（SaveGame Header）设置的下一次加载目标。

需要明确的是，存档头中的目的地图字段仅指明下一次读档时应当打开哪张地图，它并不决定具体的出口、入口或出生点位置；诸如 `PlayerStartTag` 等出生点标识由另外的独立变量维护，不由该目的地参数修改。

<span id="为什么改了数组还要替换回去" aria-hidden="true"></span>

## `SaveWorldState` 的实现逻辑与数组保护

在个人仓库的具体实现中，`SaveWorldState` 函数通过严格的键名提取与局部替换机制来确保数据隔离：

提取当前地图名与可选目的地更新：函数首先从当前的 `UWorld` 调用 `GetMapName()` 获取名称，并移除 `StreamingLevelsPrefix` 前缀，以此作为当前地图的唯一键名。同时，只有当传入的 `DestinationMapAssetName` 非空时，才会更新存档头中的 `WorldAssetName` 与 `MapName`；若为空，则保持原有加载目标不变。 [个人实现 · 当前地图与目的地](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Game/AuraGameModeBase.cpp#L77-L101)

按值获取与局部快照重建：函数根据当前地图名在 `SavedMaps` 数组中查找对应的 `FSavedMap`，若不存在则先追加一个空项。随后调用 `GetSavedMapWithName`——注意该函数按值返回一个局部副本。代码会清空该局部副本中的 `SavedActors` 列表，遍历当前 `UWorld` 中所有有效且实现了 `USaveInterface` 的 Actor，依次序列化记录它们的名称（Actor Name）、变换（`Transform`）以及自定义存档字节流（Archive Bytes）。 [个人实现 · 按值返回地图记录](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Game/LoadScreenSaveGame.cpp#L6-L18)

精准替换而非全量覆盖：重建完成后，函数通过当前地图名在 `SavedMaps` 数组中定位原项并直接替换，最后将整个存档对象写回存档槽（Save Slot）。这一步必须确保数组中的其他地图项完好保留，绝不能把重建当前地图快照的逻辑写成向旧列表追加数据（累加），也不能直接覆盖整个 `SavedMaps` 数组。 [个人实现 · 序列化与替换地图记录](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Game/AuraGameModeBase.cpp#L102-L130)

在技术演进上，这延续了课程《Checkpoints》第 13 节按地图组织存档数据的核心架构（相关英文字幕时间轴参考：01:22 讲解地图记录结构，07:25 获取当前地图项，12:10–14:21 序列化变换与字节流，约 19:30 执行写回操作，该节字幕总长至 21:46），并在个人固定提交中额外引入了可选目的地的解耦设计。

```text
# 本站纸面练习，两个键故意取不同的值
本次写入的世界记录 = 村庄
下次载入的目的地图 = 地牢

# 再次保存地牢后，村庄的记录仍应存在
地图快照集合 = { 村庄: 已开入口, 地牢: 已激活石碑 }
```

<span id="用同名对象发现分区错误" aria-hidden="true"></span>

## 验证设想与回归排查（未实测）

由于以下两项验证场景尚未在工程中实际运行测试，在此作为后续回归测试的明确设想留存：

设想一：跨地图切换后的历史状态保留

在玩家开启村庄机关并触发切换存档时，写入的“村庄快照”与存档头记录的“地牢目的地”在逻辑上本身就允许不同。当玩家进入地牢并触发下一次存档时，地牢的快照应当作为新项写入，而此前保存的村庄旧项必须依然完整保留在 `SavedMaps` 数组中，不被擦除。

设想二：跨地图同名 Actor 的隔离验证

在村庄和地牢两张地图中，各放置一个名为 `Gate01` 的测试物件。测试流程设想为：在村庄中将 `Gate01` 设为开启状态并保存；进入地牢后，将地牢中的 `Gate01` 设为关闭状态并再次保存。在读档校验时，逻辑应当先判定外层的地图键名，再读取其下的 `Gate01` 字节数据，确保两处状态各自独立。如果在假设的回归测试中出现后一次保存导致两处 `Gate01` 状态相同的情况，排查重点应锁定在两处：一是通过地图名取出 `FSavedMap` 副本时的键值匹配是否准确，二是最终写回 `SavedMaps` 原数组时的索引替换是否误覆盖了其他地图项。
