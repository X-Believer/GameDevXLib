---
title: "Action Roguelike｜组件式动作与世界存档"
subtitle: "用 C++ 动作组件组织冲刺与攻击，以接口筛选可保存物件，分析对象标识和存档恢复。"
kind: "项目索引"
group: "作品集"
status: "仓库索引"
categories: ["portfolio","engine","source"]
sourceAuthors: ["Shuyang Xing","Tom Looman"]
keywords: ["Learning_ActionRoguelike","UE 4.27","C++","Actor Component","UObject","Gameplay Tags","RPC","SaveGame","序列化","对象标识"]
sources: [{"label":"Learning_ActionRoguelike","url":"https://github.com/X-Believer/Learning_ActionRoguelike"},{"label":"动作查找、本地执行与服务器请求","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueActionComponent.cpp#L113-L138"},{"label":"世界物件序列化与还原","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L270-L338"}]
related: ["shuyang-projects","looman-savegame-identity","looman-framework-lifetime","looman-pso-first-draw"]
---

玩家按下冲刺键时，角色把动作名交给组件。玩家在篝火存档时，Game Mode 则要辨认世界里哪些物件值得保存。Tom Looman 课程的这个 UE 4.27 学习工程给这两个问题分别留了清晰的入口。

## 让动作和世界状态各自归位

`URogueActionComponent` 按名称查找动作，检查 `CanStart` 后执行。客户端也会发出服务器请求。这一段适合追查本地即时反馈和服务端决定分别在哪发生，以及两端条件不一致时会怎样。存档通过接口筛选 Actor，将对象名、变换和标记为 SaveGame 的字段写入记录。加载时，Game Mode 按 Actor 名称匹配场景对象，恢复属性并通知对象重建表现。可以用一个关卡箱子检查对象改名后能否找到旧记录，从而说明为什么演进中的地图往往需要稳定 ID。

## 简历表述

- 在 UE 4.27/C++ 中实现组件式动作分发与服务器 RPC，组织冲刺、攻击等动作的启动条件和执行路径。
- 利用 UE 反射序列化和 SaveGame 记录世界物件，能说明对象匹配、存档版本和读档后表现恢复的边界。
