---
title: "角色挨打只写一次参数，材质怎么自己把闪白消退？"
subtitle: "让角色报告最近受击时刻，由表现层推算闪光进度，再检查重复命中的视觉效果。"
kind: "课程对读"
group: "ActionRoguelike · 材质反馈"
categories: ["courses","engine","source"]
sourceAuthors: ["Tom Looman","Shuyang Xing"]
keywords: "TimeToHit 动态材质 材质时间 受击闪白 视觉反馈"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"玩家收到负生命变化时写入时刻","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueCharacter.cpp#L132-L145"},{"label":"训练假人更新同名材质参数","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueTargetDummy.cpp#L30-L36"},{"label":"AI 角色发送材质时间","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/AI/RogueAICharacter.cpp#L43-L60"},{"label":"Tom Looman · 课程公开目录","url":"https://tomlooman.com/courses/unrealengine-cpp/"}]
---

在动作游戏中制作受击闪白时，开发者不一定非要让玩家角色、训练假人和敌人在每一帧的 Tick 里手动调整材质亮度。一种更轻量的做法是让受击对象只在被打中的那一刻向材质传入当前时间戳，后续由材质自己算出距离受击已经过去了多久，从而完成高光的自然衰减。

<span id="一次事件如何维持短暂的视觉效果" aria-hidden="true"></span>

## 用单一受击时间戳驱动材质自发衰减

这套机制的触发条件很明确：只有当生命值变化量小于零时，逻辑层才会把当前的世界时间写入材质的命名标量参数。在具体实现上，训练假人的代码直接硬编码写入了 `TimeToHit`，而玩家角色与敌人则读取各自预先配置好的参数名来执行写入。

拿到这个时间戳后，材质端只要用自身的当前时间减去最近一次受击时间，就能得出流逝的时间差，再结合预设的持续秒数算出淡出权重。不过需要注意，这里关于淡出曲线的推演主要是为了说明计算原理；本文的考据依据仅限于 C++ 源码的写入点以及相关课程字幕，并未从二进制材质资产中反推出具体的节点连线。[玩家收到负生命变化时写入时刻](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueCharacter.cpp#L132-L145) [训练假人更新同名材质参数](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueTargetDummy.cpp#L30-L36) [AI 角色发送材质时间](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/AI/RogueAICharacter.cpp#L43-L60)

这种基于时间戳的写法会带来一个副产品：当角色在短时间内遭到连续攻击时，第二次受击的新时间戳会直接覆盖旧值，导致闪白动画从头重新计时，而不会将两次受击的亮度叠加。如果项目确实需要猛烈连击比单次挨打更亮，就必须额外传递受击强度或累计值参数。此外，在排查面板表现时，还要确保材质读取的当前时间与 C++ 代码传入的世界时间使用完全一致的时间基准。

<span id="三种输入分清颜色为何不变" aria-hidden="true"></span>

## 用三类输入测试排查材质不亮的原因

在验证受击闪白逻辑时，可以通过依次施加“一次伤害、一次治疗、两次短间隔伤害”这三种测试输入，并记录每次的参数写入次数与具体数值来定位问题：

* **一次伤害：** 生命值减少，正常触发一次时间戳写入。
* **一次治疗：** 生命值增加，不满足小于零的条件，代码应当直接跳过写入分支。
* **两次短间隔伤害：** 连续触发两次写入，且记录下的两个时间戳数值应当有所区别。

如果日志显示写入次数和时间戳完全正确，但唯独某一种敌人的网格体在挨打时没有出现闪白，建议先核实该网格体所使用材质中的标量参数命名是否与代码配置一致，确认无误后再去排查颜色混合模式或衰减曲线。

<span id="对读位置" aria-hidden="true"></span>

## 课程时间轴与源码参考定位

如果希望对照原始视频与代码库查看细节，可以参考以下由 Shuyang Xing 整理的学习提交 `be43c84` 及对应课程节点：

* **受击时间参数引入：** 对应 Lecture 8 第 03 节的 05:40 处。
* **材质参数名称核对：** 对应 Lecture 13 第 05 节的 03:16 处。
