---
title: "短按 ADS 没留下动作，合并移动可能吞掉了什么？"
subtitle: "合并相邻 SavedMove 可以省流量，对会改变模拟的状态边界应保留。"
kind: "面试题"
group: "界面与移动情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation CanCombineWith"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDCharacterMovementComponent.cpp · CanCombineWith", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp#L120"}, {"label": "GDCharacterMovementComponent.cpp · CanCombineWith", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp#L120"}, {"label": "Epic Games · UCharacterMovementComponent::CallServerMove (UE 5.3)", "url": "https://dev.epicgames.com/documentation/unreal-engine/API/Runtime/Engine/GameFramework/UCharacterMovementComponent/CallServerMove?application_version=5.3"}]
related: ["gas-scenario-090", "gas-scenario-092", "gas-7"]
interviewScenario: "加完带宽优化后，按下又迅速松开瞄准，服务器有时只看到正常移动，远端没有那小段减速。怎样验证是否是移动合并边界丢失？"
---

## 知识点

合并相邻 SavedMove 可以省流量，对会改变模拟的状态边界应保留。判断依据应来自每条记录的具体内容。

## 参考回答

比较捕获 Move 时和实际发送的序列。CanCombineWith 试图拒绝冲刺或 ADS 变化的组合，但样例用 &NewMove 转为 FGDSavedMove*，取到的是智能指针对象的地址。检查正确的对象访问如 NewMove.Get() 以及它确为自定义类型的前提，保留 Super 的其他约束。用正反向切换和不切换三组记录验证。

[项目源码节选，注释为本站补写](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp#L123-L126)。

```cpp
// 冲刺切换时跳过合并是合理的。移植到新项目时应检查下方取指针的写法。
if (SavedRequestToStartSprinting != ((FGDSavedMove*)&NewMove)->SavedRequestToStartSprinting)
{
    return false;
}
```

## 追问

禁掉全部组合可以让症状消失，怎样证明恢复边界判断以后没有无谓增流量？
