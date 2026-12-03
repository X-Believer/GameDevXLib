---
title: "从地牢回到村庄，存档怎样记住两个世界？"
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

想象玩家刚开启地牢入口，准备从村庄进入地牢。现在有两个都合理的地图名：刚被改变的村庄，和下次要进入的地牢。若存档里这两处共用一个键，村庄里刚发生的变化就可能进了地牢的记录。

## 目的地和当前地图各管一件事

个人仓库的 SaveWorldState 从当前 World 取地图名，并移除 StreamingLevelsPrefix。传入非空目的地时，存档头的出生地图信息随目的地更新。随后，函数仍按**当前**地图名取 FSavedMap，重新收集这张地图上的持久化对象。课程第 13 节是按地图组织数据的基础；可选的目的地参数是个人仓库最终版里又向前走的一步。[个人实现 · 当前地图与目的地](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Game/AuraGameModeBase.cpp#L77-L101)

## 为什么改了数组，还要替换回去？

GetSavedMapWithName 按值返回。局部变量里的 SavedActors 清空、重建完毕，存档对象中的记录仍然保留原值。实现因此会按地图名找到原记录，再将新快照写回。同一份存档还可能留着上一张地图的数据；只替换这一项，其他地图才能各自保留最后一次保存结果。[个人实现 · 序列化与替换地图记录](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Game/AuraGameModeBase.cpp#L102-L130) · [个人实现 · 按值返回地图记录](https://github.com/X-Believer/GAS_Learning_Aura/blob/b3a0bf7c9d5442ec9fa26e6993dba3b9608cdf89/Source/Aura/Private/Game/LoadScreenSaveGame.cpp#L6-L18)

```text
# 本站纸面练习，两个键故意取不同的值
本次写入的世界记录 = 村庄
下次载入的目的地图 = 地牢

# 再次保存地牢后，村庄的记录仍应存在
地图快照集合 = { 村庄: 已开入口, 地牢: 已激活石碑 }
```

## 用同名对象发现分区错误

可在两张地图各放一个名为 Gate01 的测试物件，先让村庄的开启、地牢的关闭，然后分别保存。读回时先比对地图键，再检查各自 Gate01 的状态。如果最后一次保存使两处都变成相同状态，比对本次取出的 FSavedMap 和最终写回的位置，比反复观察开门动画更快。这组验证专门针对分地图快照，尚未在本文中运行。

阅读定位为 Checkpoints 第 13 节英文字幕。01:22 介绍地图记录，07:25 取出当前地图数据，12:10 至 14:21 收集变换与字节，19:30 附近写回；字幕至 21:46。

