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

按下跳跃键后，在 `CommitAbility` 的失败分支和 `Jump()` 前分别打断点。第一个告诉你提交没成功，第二个用来确认后续代码是否还执行。这个样例有可能两个断点都命中，原因藏在 `EndAbility` 后面的几行。

## 沿着一次提交失败往下读

样例构造函数先把跳跃设为 `NonInstanced`。激活时，代码检查权威端身份或预测键，才尝试 `CommitAbility`。提交失败会进入 `EndAbility`，但后面的角色类型转换和 `Jump()` 仍在同一个外层分支。只要没有提前返回，执行就会继续到转换处。

## 在两个返回点旁边作标记

以下是根据原项目控制流写的简化示意，省略参数和角色转换。最后一行是否会执行，单看缩进就能判断。

```cpp
if (!CommitAbility(/* 当前激活的参数 */)) {
    EndAbility(/* 结束本次激活 */);
    // 这里没有 return，下面的调用仍然可达。
}
Character->Jump();
```

验收时给「技能进入激活」和「这次提交成功」分别记日志。若已激活却提交失败，看的是断点是否走到 `Jump()`。角色能不能真的离地还取决于移动状态，只看画面容易漏掉仍然发出的请求。这里的结果来自源码推演，尚需在需要的运行环境验证。

## 面试追问怎样回答

如果设计要求只有成功提交的跳跃才发出动作请求，最小改动是在失败路径结束技能后返回。再分别覆盖提交成功、提交失败和已有预测修正三种场景，记录动作请求次数和生命周期回调。先验证游戏规则，再考虑是否需要调整网络预测；两类问题在画面上都可能像一次多余的跳跃。
