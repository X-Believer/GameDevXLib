---
title: "开火技能的 C++ 代码审查"
subtitle: "评审样例开火技能。先复现一次提交失败仍创建任务，再检查事件回调中无效的英雄引用和非角色受击目标。按可确认的影响安排修复与验证。"
kind: "面试题"
year: ""
group: "项目追问"
categories: ["engine","gas","source"]
keywords: "GAS UE5.3 code review 空指针"
sourceAuthors: ["Dan Kestranek"]
status: "源码对读"
sources: [{"label":"开火技能","url":"https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp"},{"label":"属性集结算","url":"https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp"}]
---

## 参考回答

我会先把控制流问题钉在两处。第一处在 ActivateAbility，CommitAbility 返回失败后虽然调用 EndAbility，当前函数却继续选择蒙太奇并创建任务。让提交明确失败一次，观察任务工厂是否仍被调用，再加早退验证。第二处在 EventReceived，Avatar 转为 Hero 失败也只结束能力。下一句读取 Hero 的枪口之前，要从这次回调返回。

再检查目标及资源的约束。PostGameplayEffectExecute 前一处 TargetCharacter 检查只保护那个分支，后面的 IsAlive 仍可能面对空指针。先决定哪些 Avatar 可参与结算，再决定限制目标还是把生命结算与角色反应拆开。效果 Spec、延迟生成结果和动画/任务资源的有效性属于下一组边缘测试。通过缺资产的配置实际走一遍，在写属性、生成 Actor 或登记回调前看到受控退出。

## 知识点详解

`EndAbility` 是结束技能生命周期的调用，不会像 `return` 一样终止当前 C++ 函数。代码审查要沿控制流继续读到下一次解引用、Task 激活和 Actor 创建，判断失败后是否仍会产生副作用。优先级上，“已结束仍继续执行”和“可能空指针解引用”高于一般风格问题。对修复方案也要考虑提交顺序：`CommitAbility` 可能已处理成本/冷却，后续资源缺失时不能仅调用 `EndAbility` 就假定费用自动退回；需要明确失败策略与测试。

项目代码节选（**当前源码问题**；右侧注释说明风险，不代表已经修复）：

```cpp
if (!CommitAbility(Handle, ActorInfo, ActivationInfo))
{
    EndAbility(CurrentSpecHandle, CurrentActorInfo, CurrentActivationInfo, true, true);
    // 缺少 return：之后仍执行蒙太奇 Task 的创建与激活。
}

AGDHeroCharacter* Hero = Cast<AGDHeroCharacter>(GetAvatarActorFromActorInfo());
if (!Hero)
{
    EndAbility(CurrentSpecHandle, CurrentActorInfo, CurrentActivationInfo, true, true);
    // 缺少 return：下方 Hero->GetGunComponent() 可能解引用空指针。
}

if (!TargetCharacter->IsAlive()) // 属性集代码：前面虽然检查过指针，这里未保护。
{
    // 此处只有已注释的调试日志。奖励在 SetHealth 之后的另一处分支处理。
}
```

最小修复是在两个 `EndAbility` 后返回，并对目标类型和所有关键资源建立失败路径。验证可故意让成本不足、Avatar 类型不符、GE/投射物类缺失，观察是否继续播放、生成、扣费或崩溃；随后做一次正常开火的回归验证。

## 追问

你会给哪两个问题写最小复现？如何在失败路径验证没有“消耗了资源却没开火”或重复结束技能？

## 源码与参考

[开火技能](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/Abilities/GDGA_FireGun.cpp)、[属性集结算](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AttributeSets/GDAttributeSetBase.cpp)。
