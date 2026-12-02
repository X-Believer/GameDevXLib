---
title: "开火技能的 C++ 代码审查"
subtitle: "现场 code review：这段项目代码有哪些值得追问的健壮性问题？请按影响排序说明修法。"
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

首先，`UGDGA_FireGun::ActivateAbility` 在 `CommitAbility` 失败后调用 `EndAbility` 却没有 `return`，后续仍可能创建并激活 Task；应立即返回。其次，`EventReceived` 中 Hero 转型失败后也只 `EndAbility`，仍继续解引用 `Hero`；同样需要返回。再次，`PostGameplayEffectExecute` 在检查 `TargetCharacter` 是否为空的分支里，后面却直接调用 `TargetCharacter->IsAlive()`；应确保目标类型符合约束或安全退出。最后，`DamageEffectSpecHandle.Data.Get()`、`SpawnActorDeferred` 结果及蒙太奇/Task 等关键资源也值得做有效性检查，失败时有清晰结束路径。回答时区分已由代码直接证明的缺陷与需要运行时验证的风险。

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
