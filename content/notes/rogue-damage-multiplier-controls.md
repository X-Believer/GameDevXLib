---
title: "把伤害倍率调成两倍，为什么血条实际只少了一点？"
subtitle: "区分输入伤害、倍率处理、生命上下限和最终广播的实际变化量。"
kind: "课程对读"
group: "ActionRoguelike · 调试工具"
categories: ["courses","engine","source"]
sourceAuthors: ["Tom Looman","Shuyang Xing"]
keywords: "Console Variable DamageMultiplier 属性夹取 实际变化量 对照实验"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"倍率变量与默认值","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueAttributeComponent.cpp#L6-L10"},{"label":"应用倍率、夹取与变化通知","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueAttributeComponent.cpp#L28-L65"},{"label":"AI 独立的生成开关","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L65-L83"},{"label":"Tom Looman · 课程公开目录","url":"https://tomlooman.com/courses/unrealengine-cpp/"}]
---

关卡调试中，把伤害倍率调高后，训练对象最终只少了剩余的 5 点生命。单凭血条上的这 5 点变化，无法断定控制台的倍率设置是否生效。排查时，需要将原始输入、乘以倍率后的期望变化量以及属性最终发生的实际变化分开记录。

<span id="哪一步改变了你看到的数字" aria-hidden="true"></span>

## 哪一步决定了实际扣血量？

项目的伤害倍率默认值为 1。逻辑处理时，只有代表伤害的负数生命变化才会乘以该倍率；计算后的新生命值会被限制在 0 到最大生命值之间，随后系统再用新值减去旧值，得出 `ActualDelta`（实际变化量）。例如，目标仅剩 5 点生命时，若输入 -10 且倍率为 2，期望变化量虽然是 -20，但经过范围限制后，最终的 `ActualDelta` 仍为 -5。在相同倍率下，输入 +10 的治疗请求不会进入负数分支。权限端负责更新生命值，并依据实际变化量来触发相关通知与死亡判定。[倍率变量与默认值](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueAttributeComponent.cpp#L6-L10) [应用倍率、夹取与变化通知](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueAttributeComponent.cpp#L28-L65)

在个人学习实现中，系统还会先调用一次怒气变化，之后才检查 `CanBeDamaged`。如果只想做纯粹的生命数值实验，建议同步记录怒气变化或直接观察生命读数，避免混淆。此外，关卡中设有独立的定时刷怪开关，测试时关闭它可以减少新生成对象的干扰，不过该开关仅控制后续的刷怪请求，不会回收场上已经存在的敌人。[应用倍率、夹取与变化通知](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueAttributeComponent.cpp#L28-L65) [AI 独立的生成开关](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L65-L83)

<span id="一次只改一个变量" aria-hidden="true"></span>

## 隔离变量验证与定位依据

验证倍率与边界限制时，需要把两组测试拆开：先从相同的高生命值出发，重复输入相同的负向变化，依次对比倍率为 1 和 2 的结果，借此单独观察倍率是否起效；接着把初始生命值降到 5 点，在同样条件下再比较一次，专门验证零值夹取。如果界面上的受击反馈数字与血条实际扣血量不一致，优先排查 HUD 读取的是请求值还是 `ActualDelta`，同时为每条读数标明其所属的网络端事件。

<span id="对读位置" aria-hidden="true"></span>

## 课程与代码定位

上述数值约定与反馈逻辑可在课程视频和源码中直接对照：伤害数值的符号约定位于 Lecture 15 第 03 节 17:24，受击反馈机制位于 Lecture 13 第 05 节 03:16，对应的源码实现固定在 Shuyang Xing 的个人学习提交 `be43c84` 中。
