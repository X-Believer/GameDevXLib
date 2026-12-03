---
title: "两个效果共享冷却标签，为什么图标显示的是较长的那一个？"
subtitle: "按标签查询可以返回多个活动 GE。"
kind: "面试题"
group: "联机与角色情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UAsyncTaskCooldownChanged::GetCooldownRemainingForTag"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "AsyncTaskCooldownChanged.cpp · UAsyncTaskCooldownChanged::GetCooldownRemainingForTag", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskCooldownChanged.cpp#L105"}, {"label": "AsyncTaskCooldownChanged.cpp · GrantedTags.GetByIndex(0)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskCooldownChanged.cpp#L69"}, {"label": "AsyncTaskCooldownChanged.cpp · DurationAndTimeRemaining[BestIdx].Value", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskCooldownChanged.cpp#L128"}, {"label": "Epic Games · Actor Owner and Owning Connection", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-owner-and-owning-connection-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-068", "gas-scenario-070", "gas-11"]
interviewScenario: "一项技能和一个场景机关都给英雄施加同一冷却标签。拥有端收到第二个效果后，希望 UI 显示刚施加者的时间，却得到另一组剩余时间和总时长。如何判断是查询语义还是延迟？"
---

## 知识点

按标签查询可以返回多个活动 GE。最近施加、原始持续时间最长、此刻剩余时间最长是三种选择，输出的两个数字还必须来自同一个句柄。

## 参考回答

GetCooldownRemainingForTag 对匹配效果取剩余时间与时长对，按剩余时间的最大值挑选同一行。建议先在权威端让较早的 A 剩 6/总 10 秒，较新的 B 剩 4/总 5 秒，应读到约 6 和 10。另跑一组让 A 只剩 2 秒、B 仍剩 4 秒，预期改为 4 和 5。到拥有端重跑时记录到达时刻。另核对新增回调用 GrantedTags.GetByIndex(0) 形成查询，含多个授予标签时首项可能并非所监听标签。

## 追问

若产品要显示某一机关独有的冷却，还缺少什么身份信息？
