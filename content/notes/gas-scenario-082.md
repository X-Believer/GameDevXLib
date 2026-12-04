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

让一次确定会掉血的攻击发生在换肤之后。给监听者和当前 Widget 都打印对象标识，先判断三条日志是否来自三个代理，还是同一代理触发了三次。再把每个对象追到 `ListenForAttributesChange` 和 `EndTask`，核对它登记的是哪个 ASC、哪项属性。

+样例的 `EndTask` 会逐项执行 `RemoveAll(this)`，README 要求在 Widget 的 `Destruct` 中手动调用。修完后重复开关十次，每次只打一次，检查是否只有当前 Widget 得到一条通知。

## 追问

如果 Widget 只是设置 Hidden 而没有销毁，应该继续监听还是在关闭动作显式解绑？
