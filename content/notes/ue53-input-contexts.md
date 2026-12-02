---
title: "锁定目标时，两个动作都绑定了 J，谁会收到按键？"
subtitle: "对照 Throne 的 0 与 3 两层输入，在 UE 5.3.2 里分别检查有效键位、Triggered 回调，以及退出锁定后的恢复。"
kind: "教程精读"
group: "UE 输入与交互"
categories: ["engine", "source", "authors"]
keywords: ["Enhanced Input", "增强输入", "Unreal Directive", "Tezenari", "Throne", "Target Lock", "Input Mapping Context", "bConsumeInput", "QueryKeysMappedToAction", "RemoveMappingContext", "ClearAllMappings", "Hold", "Triggered", "PIE"]
sourceAuthors: ["Tezenari", "Epic Games"]
status: "全文与 PIE 实测"
related: ["unreal-directive", "lyra-pawn-init-states", "directive-tags-in-practice"]
sources:
  - label: "Tezenari · Enhanced Input: What you need to know"
    url: "https://unrealdirective.com/articles/enhanced-input-what-you-need-to-know/"
  - label: "Epic · UE 5.3 Enhanced Input"
    url: "https://dev.epicgames.com/documentation/en-us/unreal-engine/enhanced-input-in-unreal-engine?application_version=5.3"
  - label: "Throne · 固定提交 · 角色安装基础上下文"
    url: "https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Characters/ThroneHeroCharacter.cpp#L97-L113"
  - label: "Throne · 固定提交 · 锁定上下文的安装与移除"
    url: "https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/AbilitySystem/Abilities/HeroGameplayAbility_TargetLock.cpp#L238-L259"
---

假设一个动作游戏复用键盘 J，平时用它交互，锁定目标时用它切换目标。你把锁定上下文的优先级设高，给切换动作加了长按要求。玩家轻点 J，会走基础交互、切换目标，还是两边都没反应？这个小问题得同时看两次决定：当前有哪些键位有效，当前这次输入又满足了哪个触发条件。

## Throne 在哪里取得和归还输入

Throne 的 UE 5.3 项目给出了两个值得分开追踪的安装点。角色在 `SetupPlayerInputComponent` 中把默认映射上下文以优先级 **0** 加入本地玩家子系统。锁定能力先调用 `TryLockOnTarget`，成功后才安装锁定移动与输入。锁定上下文的优先级是 **3**。`EndAbility` 先复位锁定移动和输入，再执行后续清理。复位输入时，源码把先前使用的 `TargetLockMappingContext` 原样传给 `RemoveMappingContext`。[角色安装基础上下文](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/Characters/ThroneHeroCharacter.cpp#L97-L113) · [能力开始与结束](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/AbilitySystem/Abilities/HeroGameplayAbility_TargetLock.cpp#L20-L38) · [锁定层的添加与移除](https://github.com/X-Believer/GAS_Learning_Throne/blob/c80debb49ad969509241cb24d9182cca3df7a437/Source/Throne/Private/AbilitySystem/Abilities/HeroGameplayAbility_TargetLock.cpp#L238-L259)

从这段代码可以判断谁负责锁定层的生命周期。具体物理键、是否消费、触发器则还取决于映射与动作资产。下面的 J、K 和长按规则由本站单独构造，帮助观察这种分工的结果。Throne 的固定提交只用于核对项目调用路径。

## 从一张动作资产到一次回调

Tezenari 把动作、上下文和本地玩家子系统放在一起解释。Input Action 表达玩家想做什么。Input Mapping Context（IMC）把一个键连到动作，也可以给那条映射配置触发器。本地玩家子系统管理这个玩家正在使用的上下文。优先级传给 `AddMappingContext`，消费属性 `bConsumeInput` 位于动作上。Epic 的 UE 5.3 文档进一步区分了被输入激活、正在评估，以及已经满足要求的 `Triggered`。[Unreal Directive 的上下文与优先级说明](https://unrealdirective.com/articles/enhanced-input-what-you-need-to-know/#add-mapping-context) · [动作的消费属性](https://unrealdirective.com/articles/enhanced-input-what-you-need-to-know/#consume-input) · [Epic UE 5.3 的触发状态](https://dev.epicgames.com/documentation/en-us/unreal-engine/enhanced-input-in-unreal-engine?application_version=5.3)

这决定了调试工具该放在哪里。`QueryKeysMappedToAction` 在 5.3.2 中读取此玩家已经重建的有效映射。它能回答“J 是否还有机会输入这个动作”。要回答“这一次按下是否通过条件”，还要绑定相应事件并计数。直接用 `InjectInputForAction` 指定动作会跳过这里要测试的“一个键归哪个动作”这一步。编辑器里也可以用 `showdebug enhancedinput` 查当前动作状态。[Tezenari 的动作注入示例](https://unrealdirective.com/articles/enhanced-input-what-you-need-to-know/#inject-input-for-action) · [输入调试视图](https://unrealdirective.com/articles/enhanced-input-what-you-need-to-know/#showdebug-enhancedinput)

## 八次换层，分别按 J 和 K

本站建立了一个独立 UE 5.3.2 单人 PIE 工程。基础动作映射 J、K，锁定动作仅映射 J。基础动作始终消费输入，开始时两者都在按下边沿触发一次。每一行都等默认映射重建，随后依次向本玩家的 `APlayerController::InputKey` 发送 J 的按下、释放，再发送 K 的按下、释放，两组独立计数。K 用来检查没有冲突的那个键。下表来自两个独立编辑器进程，两次得到相同的 24 条原始记录。

| 依次对这个玩家做的操作 | 重建后 J 映射到 | 轻点 J 的 Triggered 回调 | 轻点 K 的 Triggered 回调 |
| --- | --- | --- | --- |
| 仅装基础层 0 | 基础 | 基础 1 次 | 基础 1 次 |
| 叠加锁定层 3，锁定动作消费 | 锁定 | 锁定 1 次 | 基础 1 次 |
| 锁定层优先级降为 −1，基础动作仍消费 | 基础 | 基础 1 次 | 基础 1 次 |
| 锁定层回到 3，关闭锁定动作的消费 | 基础、锁定 | 两者各 1 次 | 基础 1 次 |
| 换上优先级 3 的长按锁定层，恢复消费，门槛 10 秒 | 锁定 | 两者均 0 次 | 基础 1 次 |
| 仅移除长按锁定层 | 基础 | 基础 1 次 | 基础 1 次 |
| 清空本地玩家所有映射上下文 | 无 | 两者均 0 次 | 两者均 0 次 |
| 显式装回基础层 0 | 基础 | 基础 1 次 | 基础 1 次 |

长按那一行把两个决定分开了。查询报告 J 映射到锁定动作，轻点却没有任何 `Triggered` 回调。高优先级、会消费的普通映射已经在重建时排除了低优先级的 J。随后长按时间不足，锁定动作也没有达到触发门槛。即使它没有触发，基础动作也不会补接这次轻点。此时 K 仍能触发基础动作，说明基础上下文仍在工作。这组测量只统计 `Triggered`，不据此断言 `Started` 或 `Canceled` 的次数。

## 退出锁定后，谁负责恢复基础操作

Unreal Directive 的控制器示例提供了一个容易照搬错的函数。调用者可以传入一组上下文和 `bClearPrevious`。这个参数默认打开，示例先清空当前集合，再以优先级 0 加入传入的每一项。如果调用者确实拥有整套输入预设，这是一次明确的替换。若一个临时锁定能力只知道自己的 IMC，把这个函数当成退出按钮就会连基础操作一起清掉。实验第六至八行给出了两种操作分别需要的恢复步骤。[Tezenari 的控制器示例](https://unrealdirective.com/articles/enhanced-input-what-you-need-to-know/#enhanced-input-local-player-subsystem-1) · [定向移除](https://unrealdirective.com/articles/enhanced-input-what-you-need-to-know/#remove-mapping-context) · [清空当前集合](https://unrealdirective.com/articles/enhanced-input-what-you-need-to-know/#clear-all-mappings)

下面是可在项目中复用的写法。调用处已持有当前本地玩家的子系统与有效的锁定上下文，进入与退出使用同一个资产。

```cpp
void SetLockControls(UEnhancedInputLocalPlayerSubsystem& Input,
                     const UInputMappingContext* LockContext,
                     bool bLocked)
{
    if (bLocked)
    {
        // 为当前玩家叠加锁定。这层需要接管的按键由动作的消费设置决定。
        Input.AddMappingContext(LockContext, 3);
    }
    else
    {
        // 只归还本能力安装的那一层。基础层的其他按键在锁定期间也能保留。
        Input.RemoveMappingContext(LockContext);
    }
}
```

排查“退出后整个人物失去操作”时，先看基础动作的无冲突键 K 是否还在有效映射中。K 也消失了，检查是否清空了玩家的集合、以及谁应重新安装基础层。K 仍在而 J 消失，检查同键的高优先级上下文。若 J 仍映射到预期动作，再检查监听的是哪个事件、触发门槛有没有达到。这个顺序可以把三个表面相似的故障分开。

## 自己复现

解压实验工程，使用 UE 5.3.2 构建 `InputProbeEditor`（Win64 / Development Editor），打开 `InputProbe.uproject`。在 Session Frontend 的 Automation 页运行 `GameDevX.InputContexts`，用 `LogTemp: Display: IMC` 筛选原始日志。每组先打印查询的两对布尔值，再打印 J 与 K 各自的回调数，数对顺序均为“基础、锁定”。可以把长按门槛改短，延长自动化的按下阶段并更新预期值，观察查询结果相同、锁定回调变成一次需要什么条件。若希望长按达标后只计一次，还须打开 Hold 的 `bIsOneShot`。[下载独立实验工程（ZIP）](/labs/ue53-input-contexts-repro.zip)

实验走本地玩家控制器的逻辑按键入口，未测实体键盘、Slate/UMG 焦点、相同优先级或组合键。本地 5.3.2 对有和弦依赖的映射另有处理，本表关于消费的结论限于这里的普通按键。默认上下文更改可延后至帧末生效，工程让 PIE 继续跑帧，再进行每次查询与输入。[Unreal Directive 的重建说明](https://unrealdirective.com/articles/enhanced-input-what-you-need-to-know/#request-rebuild-control-mappings)
