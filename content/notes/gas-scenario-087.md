---
title: "关闭菜单后，两份护甲效果为什么还有一份在回调？"
subtitle: "委托绑定到具体 Handle。"
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation EndTask"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "AsyncTaskEffectStackChanged.cpp · OnGameplayEffectStackChangeDelegate(ActiveEffectHandle)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskEffectStackChanged.cpp#L33"}, {"label": "AsyncTaskEffectStackChanged.cpp · EndTask", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskEffectStackChanged.cpp#L14"}, {"label": "Epic Games · Creating Widgets", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-widgets-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-086", "gas-scenario-088", "gas-7"]
interviewScenario: "玩家拥有来自两个施加者的同名护甲增益，活动效果句柄分别为 A、B。先后获得这两份增益，再关掉菜单。后来 A 又增加一层，已关闭的订阅还收到回调。哪里漏了清理？"
---

## 知识点

标签告诉菜单这是哪类效果，活动句柄标识是哪一份。ASC 的新增和移除委托是入口，绑定到 A 和 B 的堆叠委托则各有一份登记。清理要覆盖这两个层级。

## 参考回答

看样例 OnActiveGameplayEffectAddedCallback。每次匹配都会给当前 Handle 注册层数委托，成员 ActiveEffectHandle 却只保存最后一次的值。B 到来覆盖 A 后，EndTask 可以拆掉 ASC 的入口，以及 B 上的层数委托。A 对应的订阅没有被这条路径逐项撤销。

用句柄到订阅记录的集合把每次登记与清理配对。移除效果时删除对应项，菜单关闭时遍历剩余项，检查取得的委托再解除。依次改变 A 和 B 的层数并反复开关菜单，验证两个句柄都不会继续往退出的界面送事件。

## 追问

如果 Handle 在查到委托之前已移除，清理函数应怎样安全重复执行？
