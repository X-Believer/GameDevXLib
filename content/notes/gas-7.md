---
title: "为什么把英雄的 ASC 放在 PlayerState？"
subtitle: "为什么英雄的 ASC 放在 PlayerState，而小兵的 ASC 放在 Character？Mixed 和 Minimal 又为何不同？"
kind: "面试题"
year: ""
group: "项目追问"
categories: ["engine","gas","source"]
keywords: "GAS UE5.3 技能系统组件 AbilitySystemComponent ASC 为什么放在 PlayerState replication"
sourceAuthors: ["Dan Kestranek", "Epic Games"]
status: "源码对读"
sources: [{"label":"PlayerState","url":"https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp"},{"label":"小兵","url":"https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Minions/GDMinionCharacter.cpp"},{"label":"英雄","url":"https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp"},{"label":"README：复制模式","url":"https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-asc-rm"},{"label":"官方：ASC 与 Actor","url":"https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-component-and-gameplay-attributes-in-unreal-engine?application_version=5.3"}]
---

## 参考回答

英雄的状态需要跨 Pawn 更换保留，因此项目把 ASC 与 AttributeSet 建在 `AGDPlayerState` 上，英雄 Pawn 通过 `GetPlayerState` 取得 ASC，ActorInfo 的 Owner 是 PlayerState、Avatar 是 Hero。小兵生命周期通常与本体一致，ASC 和 AttributeSet 直接建在小兵 Character 上，Owner 与 Avatar 都是小兵。英雄用 `Mixed`：活动 GE 的完整信息只复制给拥有该 Actor 的客户端，其他客户端仍接收属性、Tag、Cue 等所需状态；小兵用 `Minimal`：不向客户端复制活动 GE 详情，仍同步必要的属性、Tag、Cue。模式选择应结合客户端是否需要 GE 详情、带宽与调试需求。

## 知识点详解

ASC 的存放位置决定生命周期与初始化时机。PlayerState 上的 ASC 容易保留玩家持续状态，但客户端要等 PlayerState 复制到位才能得到它；Pawn 上的 ASC 初始化直接，却随着 Pawn 销毁而消失。`OwnerActor` 是持有 ASC 的 Actor，`AvatarActor` 是当前执行技能的身体，两者允许不同。复制模式主要规定**活动 GE 详情**发给谁，不能误解为 Minimal 模式下“属性和标签全部不同步”。属性是否复制还取决于属性自身的复制声明。使用 Mixed 时还要检查网络所有权链。此例 ASC 的 OwnerActor 是 PlayerState，PlayerState 的 Owner 是 Controller；仅把 Avatar 设成 Hero 不能建立这条链。[项目文档的 Mixed 所有权约定](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-asc-rm)若远端 UI 需要剩余时间而 Minimal 不给 GE 详情，可另复制一个经过裁剪的时间戳/状态，或调整设计和复制模式，同时评估带宽。

项目代码节选（`GDPlayerState.cpp`、`GDMinionCharacter.cpp`、`GDHeroCharacter.cpp`）：

```cpp
// 玩家：ASC 属于 PlayerState，使用 Mixed 模式。
AbilitySystemComponent = CreateDefaultSubobject<UGDAbilitySystemComponent>(TEXT("AbilitySystemComponent"));
AbilitySystemComponent->SetIsReplicated(true);
AbilitySystemComponent->SetReplicationMode(EGameplayEffectReplicationMode::Mixed);
NetUpdateFrequency = 100.0f; // 样例提高 PlayerState 更新频率，并非通用推荐值

// 小兵：ASC 属于小兵 Character，使用 Minimal 模式。
HardRefAbilitySystemComponent = CreateDefaultSubobject<UGDAbilitySystemComponent>(TEXT("AbilitySystemComponent"));
HardRefAbilitySystemComponent->SetReplicationMode(EGameplayEffectReplicationMode::Minimal);

// 英雄 Pawn 指向 PlayerState 的 ASC；Owner=PS，Avatar=this。
AbilitySystemComponent = Cast<UGDAbilitySystemComponent>(PS->GetAbilitySystemComponent());
PS->GetAbilitySystemComponent()->InitAbilityActorInfo(PS, this);
```

这是三个文件中的片段拼接，用来对照归属差异；不是可直接粘贴进一个函数的代码。

## 追问

如果小兵头顶 UI 要显示某个 Buff 的剩余时间，Minimal 模式下你如何提供数据？为何 `PlayerState` 的 `NetUpdateFrequency` 在项目里调到 100？

## 源码与参考

[PlayerState](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Player/GDPlayerState.cpp)、[小兵](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Minions/GDMinionCharacter.cpp)、[英雄](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Heroes/GDHeroCharacter.cpp)、[README：复制模式](https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/README.md#concepts-asc-rm)。[官方：ASC 与 Actor](https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-component-and-gameplay-attributes-in-unreal-engine?application_version=5.3)。
