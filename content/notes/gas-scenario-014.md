---
title: "隔了一段延时再预测施加效果，角色为何像被加成两次？"
subtitle: "一次能力激活的预测键有有效窗口。"
kind: "面试题"
group: "能力与效果情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation HasAuthorityOrPredictionKey WaitDelay"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDGA_CharacterJump.cpp · HasAuthorityOrPredictionKey", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDGA_CharacterJump.cpp#L18"}, {"label": "README.md · concepts-p-windows", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L119"}, {"label": "README.md · WaitDelay", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#L2618"}, {"label": "Epic Games · Gameplay Ability System", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine?application_version=5.3"}]
related: ["gas-scenario-013", "gas-scenario-015", "gas-1"]
interviewScenario: "把本地预测能力的临时速度效果从激活时挪到 WaitDelay 完成回调。客户端先显示了一次加速，服务器更新到达又有一次表现。该怎样验证这是不是同一条预测链？"
---

## 知识点

一次能力激活的预测键有有效窗口。异步工作完成时，最初的窗口可能已结束。延迟了动作也改变了预测与权威结果可否配对。

## 参考回答

项目跳跃在执行入口检查 HasAuthorityOrPredictionKey；这只证明它在那个入口做了判定。README 的 Creating New Prediction Windows in Abilities 一节说明普通 WaitDelay 的回调不会自动开新的作用域。为新能力在即时与延迟分支分别记录网络角色、键值、活动效果及服务器到达时间，先排除重复绑定。若这一步确实要预测，可按文档在合适的同步点建立新窗口；若能接受等待，改让服务器决定并单独提供本地显示。

[项目源码节选，注释为本站补写](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDGA_CharacterJump.cpp#L18-L23)。

```cpp
// 客户端获得有效预测键后可以进入此分支，CommitAbility 仍可能失败。
if (HasAuthorityOrPredictionKey(ActorInfo, &ActivationInfo))
{
    if (!CommitAbility(Handle, ActorInfo, ActivationInfo))
    {
        EndAbility(Handle, ActorInfo, ActivationInfo, true, true);
    }
```

## 追问

为何不能简单把激活时的旧键保存下来，等下一秒原样复用？
