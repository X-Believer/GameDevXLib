---
title: "刷怪查询明明成功，为什么出现的却是补给？"
subtitle: "沿着 EQS 查询对象和完成委托，识别个人提交中两条生成路径的交叉绑定。"
kind: "课程对读"
group: "ActionRoguelike · 环境查询"
categories: ["courses","engine","source"]
sourceAuthors: ["Tom Looman","Shuyang Xing"]
keywords: "EQS GameMode 查询委托 生成点 回调 诊断"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"开局的补给查询","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L37-L50"},{"label":"周期刷怪查询绑定","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L89-L106"},{"label":"读怪物表的完成回调","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L109-L137"},{"label":"生成补给的完成回调","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L179-L222"},{"label":"Tom Looman · 课程公开目录","url":"https://tomlooman.com/courses/unrealengine-cpp/"}]
---

EQS 调试器画出了合适的位置，关卡里出现的内容仍不对。此时继续修改位置评分可能白费工夫：查询决定“哪里合适”，完成回调决定“拿这个位置做什么”。

在 Rogue 示例里，关卡有两个需要选址的动作。开局请求给补给找落点，定时请求给怪物找生成点。UE 的环境查询系统（EQS）返回查询找到的世界位置，生成什么类由接收位置的代码继续决定。假如调试图上的坐标都在预期位置，但补给出现在刷怪时刻，可以先沿着定时请求的完成函数往下查。它读取的是怪物表还是补给类数组，比图上的评分更能解释类型为什么会换。

## 从两个请求分别画箭头

个人提交在 StartPlay 发出 PowerupSpawnQuery，却把完成事件连到 OnQueryCompleted。这个函数读怪物表，并请求加载怪物资产。定时刷怪路径发出 SpawnBotQuery，却把完成事件连到 OnPowerupSpawnQueryCompleted；后者从补给类数组挑选对象生成。两条查询都可能成功，消费结果的逻辑与查询用途却交叉了。这是该固定提交可观察的接线差异。[开局的补给查询](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L37-L50) [周期刷怪查询绑定](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L89-L106) [读怪物表的完成回调](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L109-L137) [生成补给的完成回调](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L179-L222)

函数名的一致性有助于预防这种错误，但不能代替检查。单看“spawn query succeeded”的绿色日志，也只能证明环境查询得到可用结果。若开局查询或定时器因条件没有触发，交叉绑定的外观还会随测试地图而异。

## 让诊断日志跨过异步边界

给每次请求记录查询资产名、用途、完成函数和最终生成类。用只配置一种补给和一种怪物的测试地图，在开局与下一次刷怪定时器后各看一次。若结果路径错配，应先调整绑定；若生成类正确但落点不合预期，才回到查询生成器、评分和候选点。

## 对读位置

课程字幕定位到Lecture 12 第 03 节 04:21 的 EQS 模板、第 04 节 09:29 的查询完成回调，并对照 Lecture 18 第 01 节 07:41 的补给位置。源码链接固定在 Shuyang Xing 的个人学习提交 be43c84。
