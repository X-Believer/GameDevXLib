---
sourceAuthors: ["Unreal Directive"]
title: "技能激活时，检查谁的标签？"
subtitle: "对读 Unreal Directive 的 Gameplay Tag Patterns 与样例，用晕眩和开火检验标签的作用对象与生效时机。"
kind: "教程精读"
group: "Unreal Directive"
categories: ["engine","authors"]
status: "原文精读"
keywords: "GameplayTag ActivationBlockedTags CancelAbilitiesWithTag Enhanced Input CommonUI"
related: ["gas-3","unreal-directive"]
sources: [{"label":"Unreal Directive · Gameplay Tag Patterns","url":"https://unrealdirective.com/resources/gameplay-tags/patterns/"},{"label":"GASDocumentation · Gameplay Tags","url":"https://github.com/tranek/GASDocumentation#concepts-gt"}]
---

## 把一次晕眩拆成两个时刻

角色正在蓄力时受到晕眩，设计上通常有两条要求：正在进行的蓄力被中止，随后按下蓄力键也无法重新启动。第一条需要找到已运行的技能并取消；第二条需要在之后每次激活时查看拥有者状态。只实现后一条，就会看到角色晕眩时把刚才的技能放完。[原文 GAS: Ability blocking and canceling](https://unrealdirective.com/resources/gameplay-tags/patterns/)

在纸上分别画出技能标签、角色当前拥有的标签、技能运行期间授予的标签。再给箭头写上触发时机。这样检查配置时，就能分辨是给角色加了状态，还是把技能加入了一个可被取消的类别。前者和状态持续时间有关，后者和技能定义有关。配置名称要以项目对应的引擎版本为准。

## 输入、表现和规则各有观察点

原文还讨论了按标签把 Enhanced Input 动作分派给技能、用 CommonUI 层标识界面，以及由标签变化驱动动画属性。把这三处连在一起调试时，可分别记录输入动作是否发出、ASC 是否允许激活、视听提示是否出现。看到按钮亮起，只能说明界面接收了输入，仍需从技能激活回调确认规则执行。[原文 Enhanced Input、CommonUI 与 Animation 小节](https://unrealdirective.com/resources/gameplay-tags/patterns/)

## 对照练习

给英雄配置可取消的蓄力技能和持续晕眩。两台客户端各观察一次：蓄力前施加状态、蓄力中施加状态、持续时间结束时再次按键。记录角色状态标签的计数、活动技能数、技能取消事件和界面提示。若两次晕眩重叠，还应分别撤去一个来源，检查剩余来源能否继续阻挡激活。这个实验区分了持续规则、一次事件和客户端表现，尚待在目标项目中实测。
