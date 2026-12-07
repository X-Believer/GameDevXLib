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

在调试 Unreal Gameplay Ability System 的跳跃技能时，如果在 `CommitAbility` 的失败分支和随后的 `Jump()` 调用前各打一个断点，按下跳跃键后，调试器有时会依次命中这两个断点。第一个断点说明技能提交没有成功，第二个断点则表明程序在执行完 `EndAbility` 之后，依然继续向下走到了动作触发点。

<span id="沿着一次提交失败往下读" aria-hidden="true"></span>

## 从提交失败分支向下追踪执行路径

这个样例在构造函数中将跳跃技能配置为 `NonInstanced`。当技能进入激活流程时，代码会先判断当前处于权威端身份还是持有有效的预测键，确认条件满足后才尝试调用 `CommitAbility`。

一旦提交失败，分支内部会立即调用 `EndAbility` 来结束本次激活，但后续的角色类型转换和 `Jump()` 调用依然处于同一个外层条件分支中。`EndAbility` 只是通知系统更新技能的生命周期状态，它本身并不会中断当前 C++ 函数的控制流；只要失败路径里没有写提前返回的语句，执行就会顺着代码继续推进到角色转换处。

<span id="在两个返回点旁边作标记" aria-hidden="true"></span>

## 控制流结构与验收排查基准

根据原项目的控制流结构，省略参数细节与角色类型转换后的执行逻辑如下，单从代码块缩进就能看出末尾的调用在提交失败后依然可达：

```cpp
if (!CommitAbility(/* 当前激活的参数 */)) {
    EndAbility(/* 结束本次激活 */);
    // 这里没有 return，下面的调用仍然可达。
}
Character->Jump();
```

在排查或验收这类逻辑时，应当把「技能进入激活」和「这次提交成功」拆成两条独立的日志来观察，不能只靠肉眼看角色画面。当技能已激活但提交失败时，需要重点确认断点是否走到了 `Jump()`；角色最终能不能真正离地，还取决于移动组件当前的物理与移动状态，单看画面表现很容易漏掉那些实际已经发出的动作请求。本文的这一分析结论源自对源码控制流的推演，具体表现仍需在对应的运行环境中实际验证。

<span id="面试追问怎样回答" aria-hidden="true"></span>

## 最小修复方案与排查思路

如果游戏设计要求只有在跳跃技能成功提交后才能发出动作请求，代码上的最小改动是在失败分支调用 `EndAbility` 结束技能后紧接着补充 `return`。

修改完成后，建议分别针对「提交成功」、「提交失败」以及「已有预测修正」这三种运行场景进行测试，同步记录每次触发时的动作请求次数与技能生命周期回调。在定位类似表现时，应先验证本地游戏规则与控制流是否阻断了多余调用，再考虑是否需要调整网络预测策略，因为这两类底层问题在最终画面上都可能表现为一次多余的跳跃。
