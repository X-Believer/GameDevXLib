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
interviewScenario: "为测试给开火能力设置一项资源成本，在激活进入后、提交前把资源消耗掉。CommitAbility 返回 false，蒙太奇任务的工厂断点仍命中。修复后，怎样证明这次失败能干净退出？"
---

## 知识点

开火激活让 C++ 进入函数，CommitAbility 再尝试扣除成本与应用冷却。EndAbility 修改 GAS 的能力状态。C++ 函数仍要显式结束，失败分支里的语句才会彻底退出。

## 参考回答

沿 ActivateAbility 的失败分支单步。样例在 CommitAbility 返回 false 后调用 EndAbility(..., true, true)，没有紧接 return，因而会进入瞄准判断和任务构造。给失败分支补早退。不要把动画不播放作为唯一验收条件，因为工厂和事件登记都有可能在动画之前发生。

用同一角色分别让提交失败和成功，记录创建的任务、登记的蒙太奇 Gameplay Event 监听与权威投射物。失败时三项都应为零。成功的对照需要在正确的发射事件出现后产生一次投射物。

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
