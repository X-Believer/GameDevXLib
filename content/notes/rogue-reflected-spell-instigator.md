---
title: "弹回去的魔法球命中敌人，这次伤害应该记给谁？"
subtitle: "读格挡标签、发起者转移与命中分支，核对一次反弹的归属。"
kind: "课程对读"
group: "ActionRoguelike · 动作设计"
categories: ["courses","engine","source"]
sourceAuthors: ["Tom Looman","Shuyang Xing"]
keywords: "Parry GameplayTag Instigator 魔法反弹 效果归属 命中反馈"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"动作标签的加入和移除","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueAction.cpp#L8-L36"},{"label":"格挡时转移发起者","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueMagicProjectile.cpp#L23-L45"},{"label":"普通命中的表现与销毁","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueProjectileBase.cpp#L54-L63"},{"label":"Tom Looman · 课程公开目录","url":"https://tomlooman.com/courses/unrealengine-cpp/"}]
---

在动作或射击游戏里，角色看准时机把迎面飞来的魔法球格挡回去，视觉上最直观的变化只是飞行方向调转。但在底层逻辑中，这次接触同时改变了三件事：魔法球会不会当场销毁、再次命中原施法者时伤害算在谁头上，以及后续附带的持续灼烧效果由谁触发。

<span id="一次提前返回改变整次命中的含义" aria-hidden="true"></span>

## 一次提前返回，改写命中归属与生命周期

格挡状态的生命周期与角色动作绑定：动作启动时向动作组件注入自身授予的标签，动作停止时再将标签移除。当魔法球命中有效的其他对象时，碰撞逻辑会第一时间查询受击对象动作组件上的格挡标签。

如果这次接触恰好落在格挡窗口内，代码不会走常规的结算分支，而是直接改写魔法球的飞行方向，把当前的 `Instigator` 交接给实施格挡的角色，并在进入普通命中流程前提前返回。[动作标签的加入和移除](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueAction.cpp#L8-L36) [格挡时转移发起者](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueMagicProjectile.cpp#L23-L45) [普通命中的表现与销毁](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueProjectileBase.cpp#L54-L63) 正因为这处提前返回，魔法球在这一撞中跳过了常规伤害结算、灼烧效果附加，也避开了基类里负责销毁投射物的默认命中表现。

到了下一次普通命中时，伤害系统读取的已经是更新后的 `Instigator`。这一步交接至关重要：如果代码只翻转飞行速度而漏掉归属改写，原施法者就会因为“跳过对自己造成伤害”的过滤条件而被免疫。一旦 `Instigator` 成功变更为格挡者，反弹后的魔法球不仅能有效击中原本的施法者，还能把新的归属一路带进后续的持续效果中。此外，项目在挂载灼烧动作前还会检查网络权限；在排查这类复杂交互时，建议把即时伤害来源、持续效果来源和视觉表现来源拆开记录，避免混淆。[格挡时转移发起者](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueMagicProjectile.cpp#L23-L45)

<span id="用三步重现一次归属转移" aria-hidden="true"></span>

## 用三步验证排查归属转移与时机窗口

想要确认反弹机制是否按预期运转，可以通过一组对照测试来观察状态流转：

1. 让角色 A 释放魔法球，角色 B 在格挡窗口内迎球触发接触，随后让弹回的魔法球再次命中角色 A。
2. 完整记录第一次接触前后的 `Instigator` 变化、魔法球是否得以保留，以及第二次命中角色 A 时的即时伤害与灼烧来源。
3. 等待角色 B 的格挡窗口结束后，重复上述步骤作为对照。

排查测试结果时，可以根据异常现象快速缩小范围：如果连续两次接触都在播放普通的命中销毁效果，说明魔法球在第一次就被当成常规命中处理了，此时应优先检查格挡标签的有效期以及提前返回分支是否生效；如果飞行轨迹顺利折返，但最终伤害或得分却记在了错误的角色名下，则应优先检查 `Instigator` 的来源交接逻辑。

<span id="对读位置" aria-hidden="true"></span>

## 源码与课程对读定位

如果希望对照具体实现细节，可以参考 Lecture 17 第 04 节的课程内容（09:21 处讲解攻击结果判定，11:13 处演示动作组件查询），具体的代码实现则对应 Shuyang Xing 个人学习仓库中的提交 `be43c84`。
