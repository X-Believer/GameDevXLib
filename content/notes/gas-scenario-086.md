---
title: "三个层数同时被驱散，UI 为什么只少了一层？"
subtitle: "效果移除与堆叠减一不是同一事件。"
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation OnRemoveGameplayEffectCallback"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "AsyncTaskEffectStackChanged.cpp · OnRemoveGameplayEffectCallback", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskEffectStackChanged.cpp#L19"}, {"label": "Epic Games · Creating Widgets", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/creating-widgets-in-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-085", "gas-scenario-087", "gas-7"]
interviewScenario: "某个保护效果已有三层。驱散移除整份效果后，UI 日志报告旧值 1、新值 0。界面把变化量累加，结果还剩两层。哪里出了问题？"
---

## 知识点

效果移除与堆叠减一不是同一事件。本例广播的旧值是约定值，显示代码不能把它当作每次移除前的完整层数。

## 参考回答

回调读取已移除效果的标签，但直接向外广播 0 和 1。若同界面维护总量，按 Handle 移除该项或重新查询活动列表，比累计广播差值更稳。用一份三层、同类另一份两层的用例，驱散第一份后应该只显示第二份的两层。必要时另记录被移除 Spec 的实际层数给分析日志。

[项目源码节选，注释为本站补写](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskEffectStackChanged.cpp#L57-L62)。

```cpp
// 效果被移除是一个独立通知，需要结合旧栈数理解而不是逐层倒推。
void UAsyncTaskEffectStackChanged::OnRemoveGameplayEffectCallback(const FActiveGameplayEffect & EffectRemoved)
{
    FGameplayTagContainer AssetTags;
    EffectRemoved.Spec.GetAllAssetTags(AssetTags);

    FGameplayTagContainer GrantedTags;
```

## 追问

最大层数限制、单层衰减与整份移除，在 UI 事件层要用几个不同语义？
