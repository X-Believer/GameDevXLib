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

关卡调试时把伤害倍率调高，训练对象只损失了剩余的最后 5 点生命。这个结果不能证明控制台设置没生效。输入、应用倍率后的期望变化量和属性真正发生的变化，需要各记一列。

## 哪一步改变了你看到的数字？

项目的伤害倍率默认为 1。只有负的生命变化才乘上倍率，随后将新生命限制在零到最大生命之间，再用新值减旧值得到 ActualDelta。举例：剩 5 点生命时输入 -10，倍率为 2，则期望变化量为 -20，最后实际变化量仍只有 -5。相同倍率下，输入 +10 的治疗不走负数分支。权限端更新生命值，并以实际变化检查相关通知和死亡。[倍率变量与默认值](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueAttributeComponent.cpp#L6-L10) [应用倍率、夹取与变化通知](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueAttributeComponent.cpp#L28-L65)

个人实现还先调用一次怒气变化，再检查 CanBeDamaged。如果想做纯生命数值实验，最好同时记录怒气或直接观察生命读数。关卡中有独立的定时刷怪开关，可在测试时减少来自其他对象的干扰。这个条件控制刷怪请求，不会回收场上已经存在的敌人。[应用倍率、夹取与变化通知](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueAttributeComponent.cpp#L28-L65) [AI 独立的生成开关](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L65-L83)

## 一次只改一个变量

从相同的高生命值重复输入同样的负变化，依次对比倍率 1 和 2；随后把初始值降到 5，再比较一次。前一组能观察倍率，后一组专门验证夹取。若反馈数字与实际扣血不一致，先查 HUD 使用请求值还是 ActualDelta，并给读数注明是哪一侧的事件。

## 对读位置

课程字幕定位到Lecture 15 第 03 节 17:24 的伤害数值约定，并结合 Lecture 13 第 05 节 03:16 的受击反馈。源码链接固定在 Shuyang Xing 的个人学习提交 be43c84。
