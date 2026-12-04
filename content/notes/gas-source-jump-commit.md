---
title: "跳跃技能已经结束，为什么调试器还会走到 Jump？"
subtitle: "对照 NonInstanced 跳跃样例，区分技能生命周期和 C++ 控制流。"
kind: "源码走读"
group: "GASDocumentation · Unreal Engine 5.3"
categories: ["engine","gas","source"]
sourceAuthors: ["Dan Kestranek"]
keywords: "GAS UE5.3 CommitAbility EndAbility NonInstanced Jump"
status: "固定版本源码走读与控制流推演"
sources: [{"label":"跳跃策略与激活路径","url":"https://github.com/tranek/GASDocumentation/blob/8f76c5780bdea69e0ea2cc161ab2f435f04182eb/Source/GASDocumentation/Private/Characters/Abilities/GDGA_CharacterJump.cpp#L8-L39"}]
---

这题发生在玩家已经按下跳跃键以后。GAS 样例的能力先尝试提交，再进入角色的跳跃代码。调试时同时记下能力是否仍处于激活状态，以及当前 C++ 函数有没有结束，才能解释为什么两条日志会一起出现。

这题发生在玩家已经按下跳跃键以后。GAS 样例的能力先尝试提交，再进入角色的跳跃代码。调试时同时记下能力是否仍处于激活状态，以及当前 C++ 函数有没有结束，才能解释为什么两条日志会一起出现。

## 沿着一次提交失败往下读

这份 UE 5.3 样例在构造函数中把跳跃设为 NonInstanced。激活时先检查权威端身份或预测键，再调用 CommitAbility。如果提交失败，代码调用 EndAbility；紧随其后的角色转换和 Jump 仍位于同一个外层分支。EndAbility 结束的是技能生命周期，它不会替调用者跳出当前的 C++ 函数。

## 在两个返回点旁边作标记

以下是根据原项目控制流写的简化示意，省略参数和角色转换。最后一行是否会执行，单看缩进就能判断。

```cpp
if (!CommitAbility(/* 当前激活的参数 */)) {
    EndAbility(/* 结束本次激活 */);
    // 这里没有 return，下面的调用仍然可达。
}
Character->Jump();
```

把「能进入激活」和「执行时提交成功」分别记一列。两者都成功时自然会请求跳跃；进入激活后提交失败时，当前版本也会走到 Jump。是否观察到角色离地还取决于角色移动状态，因此断点到达比观察屏幕更直接。以上是源码路径判断，本次未运行 UE 多人会话。

## 面试追问怎样回答

如果设计要求只有成功提交的跳跃才发出动作请求，最小改动是在失败路径结束技能后返回。再分别覆盖提交成功、提交失败和已有预测修正三种场景，记录动作请求次数和生命周期回调。先验证游戏规则，再考虑是否需要调整网络预测；两类问题在画面上都可能像一次多余的跳跃。
