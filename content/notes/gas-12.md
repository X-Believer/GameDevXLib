---
title: "冲刺只冷却 3 秒，为什么 HUD 起表时显示 12 秒？"
subtitle: "从 GASDocumentation 的冷却监听节点追查标签与秒数如何配错，再用 UE 5.3.2 PIE 区分效果分类、实际授予和重叠计时。"
kind: "面试题"
group: "项目追问"
categories: ["engine", "gas", "source"]
keywords: ["GAS", "Gameplay Ability System", "GASDocumentation", "冷却", "Cooldown", "冲刺", "HUD", "AsyncTaskCooldownChanged", "GrantedTags", "AssetTags", "GetByIndex", "OwningTagQuery", "NewOrRemoved", "GameplayEffect", "GameplayTag", "UE 5.3.2", "PIE"]
sourceAuthors: ["Dan Kestranek", "Epic Games"]
status: "项目源码与 PIE 实测"
related: ["gas-3", "gas-5", "gas-11"]
sources:
  - label: "GASDocumentation · 冷却监听节点的匹配、查询与广播"
    url: "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskCooldownChanged.cpp#L51-L133"
  - label: "GASDocumentation · 冷却剩余时间与 HUD 的起止通知"
    url: "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-ge-cooldown-tr"
  - label: "Epic · UE 5.3 的活动效果剩余时间与总时长查询"
    url: "https://dev.epicgames.com/documentation/unreal-engine/API/Plugins/GameplayAbilities/UAbilitySystemComponent/GetActiveEffects-_1?application_version=5.3"
  - label: "Epic · UE 5.3 的 Gameplay Tag 变更事件"
    url: "https://dev.epicgames.com/documentation/unreal-engine/API/Plugins/GameplayAbilities/UAbilitySystemComponent/RegisterGameplayTagEvent?application_version=5.3"
---

## 面试题

你给冲刺配了一个 3 秒冷却，同时在角色身上加了一个持续 12 秒的辅助状态。两者在同一帧生效，辅助状态本身不限制冲刺。UI 收到的通知里标签叫「冲刺」，时长却是 12 秒。大约 3 秒后，又收到「冲刺结束」。只有一名玩家、一个 HUD 订阅。你会打印哪些值，先改哪一行？如果两个效果都真的限制冲刺，图标该显示谁的时间？

## 参考回答

先在 `UAsyncTaskCooldownChanged::OnActiveGameplayEffectAddedCallback` 的同一次回调里同时记录本轮匹配的冷却标签、传入剩余时间查询的标签、本次效果的 Handle、最终广播的标签和秒数。本项目按正在监听的标签筛选效果，也把它当作广播的标签，却拿效果的**第一个授予标签**去查时间。3 秒效果如果先授予辅助标记、再授予冲刺冷却，查询就会把另一个同样带辅助标记的 12 秒效果算进来。最后，正确的标签搭上了别的效果的秒数。[回调实现](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskCooldownChanged.cpp#L51-L95)

我会先让查询使用本轮匹配的 `CooldownTag`，再按团队约定区分阻塞冲刺的效果与只带「冲刺相关」分类的效果。若两份独立效果都授予同一个阻塞标签，默认冷却检查要等这个标签消失，倒计时应取这些效果中**当前剩余时间最长**的那一份，并取同一份的总时长计算进度。只显示刚新增的 Handle 会漏掉旧限制。[项目的时间选择逻辑](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskCooldownChanged.cpp#L106-L133) · [Epic 的查询返回值](https://dev.epicgames.com/documentation/unreal-engine/API/Plugins/GameplayAbilities/UAbilitySystemComponent/GetActiveEffects-_1?application_version=5.3)

## 同一次通知里，标签走了两条路

本地工作目录名是 GASShooter，对应仓库是 **tranek/GASDocumentation**。作者用这个节点更新示例 HUD 的 Meteor 冷却。这里新增的冲刺、辅助状态及其组合来自独立实验。下面保留节点里与排错有关的几行，省略不同网络角色的分支，注释为本站所加。[README 中的 Meteor HUD 用法](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-ge-cooldown-listen) · [项目代码](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskCooldownChanged.cpp#L51-L80)

```cpp
if (AssetTags.HasTagExact(CooldownTag) || GrantedTags.HasTagExact(CooldownTag))
{
    // 匹配成功只能说明发现了监听标签，无法推出它在 GrantedTags 的第 0 项。
    FGameplayTagContainer CooldownTagContainer(GrantedTags.GetByIndex(0));
    GetCooldownRemainingForTag(CooldownTagContainer, TimeRemaining, Duration);

    // 此处取自 Authority 分支。标签来自外层循环，两个时间数值来自上面的查询。
    OnCooldownBegin.Broadcast(CooldownTag, TimeRemaining, Duration);
}
```

假设所有效果都只授予一个标签，这两个值就会一直相等，问题很容易漏测。只在蓝图接收端打印 `CooldownTag` 也看不出异常。最有判别力的动作是让同一个 3 秒效果保留相同的两个标签，仅交换实验里观察到的首元素，读取节点广播和用目标标签独立查询的两组值。

## UE 5.3.2 的实测对照

独立单机 PIE 里创建一个有权威角色的 Actor、一个 ASC 和一个原项目监听节点，监听 `Probe.Cooldown.Dash`，下表简称 **Dash**。提前施加一份 12 秒的 **Marker** 效果，让它与后续实验效果共享 `Probe.Support.Marker`。每组检查前两端在同一游戏帧读取数值，测试同时断言解析后的首项确实等于表中所写。真实项目应按标签含义查找。

| 同帧施加的冷却 GE | Begin 广播的标签、剩余秒数 | 独立用 Dash 查询 | 角色 Dash 计数 |
| --- | --- | ---: | ---: |
| 3 秒，授予 Dash | Dash，3.000 | 3.000 | 1 |
| 3 秒，授予顺序 Dash、Marker | Dash，3.000 | 3.000 | 1 |
| 先 7 秒、再 3 秒，两份各授予 Dash | 第二次广播 Dash，7.000 | 7.000 | 2 |
| 3 秒，授予顺序 Marker、Dash | Dash，12.000 | 3.000 | 1 |

第四行保留到自然结束。两次独立编辑器进程分别在 3.003 和 3.015 秒游戏世界时间后观测到 Dash 消失。监听器只发出一次 Dash 的 End，Dash 计数归零，12 秒 Marker 的 Handle 依旧有效。结束回调走另一条路。节点用 `NewOrRemoved` 监听指定标签，在回调报告 `NewCount == 0` 时广播 End。起表时查错了集合，结束时仍能等到正确标签消失。[注册与结束条件](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskCooldownChanged.cpp#L19-L27) · [End 广播](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/AsyncTaskCooldownChanged.cpp#L97-L103) · [Epic 的标签事件](https://dev.epicgames.com/documentation/unreal-engine/API/Plugins/GameplayAbilities/UAbilitySystemComponent/RegisterGameplayTagEvent?application_version=5.3)

第三行检验另一件事。两个独立效果都在时，如果玩家享受到一个提前解除 7 秒效果的奖励，剩下的实际限制马上变为 3 秒。测试手动移除长效果后，节点没有广播新的 Begin 或 End。再移除短效果才收到一次 End。若 UI 缓存起表值并自行倒数，它能正确判断最终结束，中途仍可能显示旧值。需要展示这类提前解除时，移除效果可触发一次重新查询。是否归零由阻塞标签及剩余效果共同判断。

## 改成用 Dash 查，为什么还有可能多显示 5 秒？

UE 5.3.2 还有一层容易凭名字猜错的行为。在安装版 `GameplayEffect.cpp` 的 `FGameplayEffectQuery::Matches(const FGameplayEffectSpec&)` 中，`OwningTagQuery` 匹配前会把 Spec 的 **Asset Tags 与 Granted Tags 都放进候选标签容器**。效果带有 Dash 分类，不能据此断言角色获得了 Dash。Epic 的 ASC 查询返回所有满足传入条件的活动效果，实际匹配范围取决于查询实现。[Epic 的查询接口](https://dev.epicgames.com/documentation/unreal-engine/API/Plugins/GameplayAbilities/UAbilitySystemComponent/GetActiveEffects-_1?application_version=5.3)

另开一轮，移除前面的 Marker。让一份 8 秒效果用 `AddDynamicAssetTag(Dash)` 标出分类，实际只授予 Marker。原节点依然广播了 Dash 的 Begin，时长 8.000，但角色 Dash 计数为 **0**。这时再加一份确实授予 Dash 的 3 秒冷却，角色计数变为 **1**。即便查询键已经换成 Dash，`MatchAnyOwningTags` 仍返回最长 **8.000**。把候选条件收窄到实际授予 Dash 的效果，才得到 **3.000**。移除这份真冷却会发一次 End，随后移除只含分类的效果不会再发 End。

若团队的约定是「精确授予 Dash 的有限时长效果阻塞冲刺」，除了在 Begin 分支检查 `GrantedTags.HasTagExact(CooldownTag)`，还可为时间查询使用同一个条件。下面是从实测查询改写的片段，`CooldownTag` 由调用方传入。它只演示有限时长、始终生效的独立效果。允许父子标签、临时抑制或无限时长时，应分别定义匹配与显示规则。

```cpp
FGameplayEffectQuery Query;
Query.CustomMatchDelegate.BindLambda([CooldownTag](const FActiveGameplayEffect& Effect)
{
    FGameplayTagContainer Granted;
    Effect.Spec.GetAllGrantedTags(Granted);   // 查看实际授予的标签
    return Granted.HasTagExact(CooldownTag); // 仅作分类的 8 秒效果不会入选
});
const auto Candidates = ASC->GetActiveEffectsTimeRemainingAndDuration(Query);
// 在 Candidates 中按剩余时间取最大，用同一项的总时长画进度。
// 空集表示当前查不到符合此条件的效果，不能当作一次有时长的 Begin。
```

## 面试追问与自测

1. **总时长 7 秒、已过 6 秒的冷却，与刚施加的 3 秒冷却同时存在，进度条取哪一对数？** 两组（剩余，总时长）是（1，7）和（3，3），应取（3，3）。若分别对两个字段求最大会拼出（3，7），这个效果并不存在。
2. **只看 UI 的 End，能断定冲刺一定成功吗？** 在引擎默认 `UGameplayAbility::CheckCooldown` 中，ASC 仍有能力冷却标签时这一关会失败。标签消失只说明这项限制解除，资源、能力自身的其他激活条件仍需检查。本文测的是权威单机下的节点、效果和时间，没有发起一次能力激活，也没有测网络延迟。
3. **为什么作者监听标签消失来结束，而不用任意一份 GE 被移除？** 同一标签可以来自不止一份效果。README 还举了网络预测的情形，服务器校正可能移除本地预测效果，角色仍处在冷却中。先分清要回答的是「这份效果还在吗」还是「这项限制还在吗」，再选计时和结束的信号。[README 对预测替换的说明](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-ge-cooldown-listen)

复现时用 UE 5.3.2 构建 Win64 / Development Editor 目标 `CooldownProbeEditor`。打开 `CooldownProbe.uproject`，在 Session Frontend 的 Automation 中运行 `GameDevX.CooldownQueryKey`，筛选 `PROBE` 查看原节点广播、独立查询和标签计数。包内包含项目原监听器、MIT 许可和实验源码。[下载独立实验工程（ZIP）](/labs/ue53-gas-cooldown-repro.zip)
