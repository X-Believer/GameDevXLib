---
title: "一次眩晕怎样影响技能、移动和晚加入的玩家？"
subtitle: "从 Unreal Directive 的 Gameplay Tags 指南读到 GASDocumentation 的三个消费者，再用 Epic 的事件定义核对持续表现。"
kind: "教程精读"
group: "Gameplay Tags"
categories: ["authors","engine","source"]
sourceAuthors: ["Unreal Directive","Epic Games","Dan Kestranek"]
status: "全文与源码对照"
keywords: ["Gameplay Tags","Unreal Directive","State.Debuff.Stun","ActivationBlockedTags","WhileActive","NewOrRemoved","眩晕","标签层级"]
related: ["gas-3","gas-7","lyra-pawn-init-states"]
sources:
  - label: "Unreal Directive · 标签命名、层级和团队约定"
    url: "https://unrealdirective.com/resources/gameplay-tags/best-practices/"
  - label: "Unreal Directive · 在配置、Data Table 和 C++ 中登记标签"
    url: "https://unrealdirective.com/resources/gameplay-tags/setup/"
  - label: "Unreal Directive · GAS、输入和动画中的应用"
    url: "https://unrealdirective.com/resources/gameplay-tags/patterns/"
  - label: "Epic · UE 5.3 GameplayCueEvent 事件语义"
    url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayCueEvent?application_version=5.3"
  - label: "GASDocumentation · 角色的标签事件处理"
    url: "https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp#L390"
---

假设角色中了两次眩晕，第一道效果先到期。面试官追问：这时能跑吗？已经在施放的技能会怎样？另一位刚进房间的玩家能看见头顶的特效吗？这里涉及三个独立的决定。读完 Unreal Directive 的命名、登记和应用三篇指南后，可以沿 UE 5.3 的 GASDocumentation 样例找出每个决定由谁执行。[Gameplay Tags 系列入口](https://unrealdirective.com/resources/gameplay-tags/)

## 从字典到角色身上的实际计数

样例在配置里登记了 `State.Debuff.Stun`，另有 `Ability.NotCanceledByStun` 和 `GameplayCue.Shared.Stun`。它们分别服务于角色状态、取消例外和视听反馈。登记让编辑器和 C++ 能引用同一个名字。运行时仍需有系统把状态授予目标。看见字典里有这个词，还需要查目标 ASC 上有没有这项状态、是谁授予的、什么时候移除。[样例标签配置](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Config/DefaultGameplayTags.ini) · [Epic 标签字典](https://dev.epicgames.com/documentation/en-us/unreal-engine/using-gameplay-tags-in-unreal-engine)

层级会影响以后新增的内容。若调试面板按 `State.Debuff` 做层级查询，它能观察到下属的眩晕。若某条规则只针对眩晕，应写明查询的叶节点与匹配方式。Unreal Directive 的命名建议可作为团队约定。Epic 允许点号分隔的任意层级，所以“三层左右”是便于阅读的经验值。[指南中的命名与层级建议](https://unrealdirective.com/resources/gameplay-tags/best-practices/) · [Epic 的层级定义](https://dev.epicgames.com/documentation/en-us/unreal-engine/using-gameplay-tags-in-unreal-engine)

## 沿三个消费者找规则

| 当场要回答的问题 | 在项目里从哪里查 | 源码给出的结论 |
| --- | --- | --- |
| 此刻想新开一个技能 | `UGDGameplayAbility` 构造函数 | 基类将眩晕加入激活阻挡条件。能否发起还要看具体技能沿用的配置。 |
| 技能已经开始，随后才中眩晕 | `AGDPlayerState::StunTagChanged` | 计数为正时请求取消匹配的活动技能，传入单独的例外集合。 |
| 当前能移动多快 | `UGDCharacterMovementComponent::GetMaxSpeed` | 检出角色持有眩晕状态后返回零。这个结果来自移动组件对状态的查询。 |

项目节选如下。为聚焦语义，省略了上面建立两个容器的语句，注释由本站补充。

```cpp
// AbilityTagsToCancel 包含 Ability，AbilityTagsToIgnore 包含 Ability.NotCanceledByStun。
// 这个调用处理已活动的技能。下一次尝试激活时，还会单独检查该技能的激活条件。
AbilitySystemComponent->CancelAbilities(&AbilityTagsToCancel, &AbilityTagsToIgnore);
```

把“眩晕不取消我”错读成“眩晕期间也可以启动我”，会漏掉表格第一行。排查叠加时，可先在纸上写四个目标计数 `0 → 1 → 2 → 1 → 0`。样例监听的是 `NewOrRemoved`，观察点在标签出现和完全消失的边界。若实际 Gameplay Effect 的叠加策略让两次施加共用一次授予，日志未必出现 2。应同时记录活动效果、标签计数和最大移速，才能说明是哪条规则导致恢复。[技能基类](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDGameplayAbility.cpp) · [PlayerState](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp) · [移动组件](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/GDCharacterMovementComponent.cpp)

## 晚加入的客户端该在哪个事件里补上特效？

Unreal Directive 的应用页把 `WhileActive` 描述成持续期间的逐帧事件。Epic 的 UE 5.3 枚举文档给出更精确的触发条件：客户端首次观察到一个带持续时间的 Cue 已经处于活动状态。中途加入正是这种情况。`OnActive` 对应客户端亲眼见到激活，`Removed` 对应持续 Cue 被移除。实现头顶的循环效果时，可以在首次观察到活动状态时检查实例是否存在，只创建一次，在移除时清理。[Unreal Directive 的 Cue 事件表](https://unrealdirective.com/resources/gameplay-tags/patterns/) · [Epic 的 UE 5.3 事件定义](https://dev.epicgames.com/documentation/en-us/unreal-engine/python-api/class/GameplayCueEvent?application_version=5.3)

可复现实验是让服务器施加一段足够长、配置了持续 Cue 的效果，随后让第二个客户端加入。分别记录两个客户端收到的事件名、目标和时间，数一数每端创建了几个循环实例。先预测晚加入者缺少哪个瞬间，再对照日志。这里给出了源码推导和实验条件，具体网络配置下的结果由这次 PIE 日志确认。[继续做 GAS 标签面试题](/notes/gas-3/)
