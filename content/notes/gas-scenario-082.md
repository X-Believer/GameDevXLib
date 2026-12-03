---
title: "换 HUD 皮肤以后每次扣血都回调两次，怎么抓重复订阅？"
subtitle: "蓝图异步节点的生命周期可能比 Widget 长。"
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation ListenForAttributesChange"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "AsyncTaskAttributeChanged.cpp · ListenForAttributesChange", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskAttributeChanged.cpp#L23"}, {"label": "Epic Games · Creating Widgets", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-widgets-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-081", "gas-scenario-083", "gas-7"]
interviewScenario: "同一局内反复开关 HUD 皮肤，角色没换。三次操作后一次属性变化产生多份 UI 日志。如何证明是不是旧监听没撤？"
---

## 知识点

蓝图异步节点的生命周期可能比 Widget 长。对同一个 ASC 用多个代理绑定同一属性，委托会通知各个实例。

## 参考回答

在 ListenForAttributesChange 和 EndTask 分别记录任务对象、ASC、属性、Widget 实例。示例 EndTask 逐个 RemoveAll(this) 后让任务可释放，README 明确要求在 Widget Destruct 手动调用。换皮前后对比创建与清理配对，把同一攻击引发的三条日志按代理指针归组。改后循环开关十次，每次只有当前 Widget 收到通知。

## 追问

如果 Widget 只是设置 Hidden 而没有销毁，应该继续监听还是在关闭动作显式解绑？
