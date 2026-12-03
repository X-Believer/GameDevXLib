---
title: "两份护甲效果分别死亡后，旧菜单还在收到回调怎么办？"
subtitle: "委托绑定到具体 Handle。"
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation EndTask"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "AsyncTaskEffectStackChanged.cpp · OnGameplayEffectStackChangeDelegate(ActiveEffectHandle)", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskEffectStackChanged.cpp#L33"}, {"label": "AsyncTaskEffectStackChanged.cpp · EndTask", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskEffectStackChanged.cpp#L14"}, {"label": "Epic Games · Creating Widgets", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-widgets-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-086", "gas-scenario-088", "gas-7"]
interviewScenario: "允许同名护甲效果拥有两个独立 Handle。菜单关掉后先前那份效果仍改变层数，日志指向已经关闭的订阅。如何审计清理？"
---

## 知识点

委托绑定到具体 Handle。若监听多个 Handle，只记最近一个无法表达全部订阅。撤销父级新增/移除委托也不等于撤销各 Handle 的变化回调。

## 参考回答

示例新增时对每个匹配 Handle 注册，却只用成员 ActiveEffectHandle 保存最后一个，EndTask 只用该成员解绑。两份都存在时分别记录委托注册和清除路径，确认第二份覆盖了记录。改为保存 Handle 到订阅句柄的集合，移除时释放该项，EndTask 查有效委托后逐项清理。验证反复打开菜单并改变前后两个 Handle。

## 追问

如果 Handle 在查到委托之前已移除，清理函数应怎样安全重复执行？
