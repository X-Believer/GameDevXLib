---
title: "CommitAbility 失败，为什么还会创建射击任务？"
subtitle: "EndAbility 更改技能状态；C++ 当前函数会继续执行，除非该分支显式离开。"
kind: "面试题"
group: "战斗与伤害情景"
categories: ["gas", "engine", "source"]
keywords: "GAS UE 5.3 GASDocumentation UGDGA_FireGun::ActivateAbility UGDAT_PlayMontageAndWaitForEvent::PlayMontageAndWaitForEvent"
status: "项目源码推演"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
sources: [{"label": "GDGA_FireGun.cpp · UGDGA_FireGun::ActivateAbility", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L25"}, {"label": "GDAT_PlayMontageAndWaitForEvent.cpp · UGDAT_PlayMontageAndWaitForEvent::PlayMontageAndWaitForEvent", "url": "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AbilityTasks/GDAT_PlayMontageAndWaitForEvent.cpp#L93"}, {"label": "Epic Games · Gameplay Effects (UE 5.3 API)", "url": "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayEffect?application_version=5.3"}]
related: ["gas-scenario-030", "gas-scenario-032", "gas-9"]
interviewScenario: "让一次技能提交失败，断点却落到蒙太奇任务工厂。应该沿哪条控制流修复并回归？"
---

## 知识点

EndAbility 更改技能状态；C++ 当前函数会继续执行，除非该分支显式离开。激活成功与提交成功也不同。

## 参考回答

查看 ActivateAbility 的失败分支，调用 EndAbility(..., true, true) 后没有 return，下一条语句仍然选择蒙太奇并建立任务。修复建议是失败后立即返回，而非只屏蔽动画通知。分别让提交失败和成功，统计任务创建、事件订阅、权威投射物数，拒绝分支应全部为零。

[项目源码节选，注释为本站补写](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp#L27-L33)。

```cpp
// 检查失败后结束能力并返回。此处之后才应开始需要提交的行为。
if (!CommitAbility(Handle, ActorInfo, ActivationInfo))
{
    EndAbility(CurrentSpecHandle, CurrentActorInfo, CurrentActivationInfo, true, true);
}

UAnimMontage* MontageToPlay = FireHipMontage;
```

## 追问

如果失败时画面没有播放动画，为什么仍值得测试任务创建次数？
