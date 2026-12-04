---
title: "同样是平局，为什么 0 比 0 和 2 比 2 会显示不同公告？"
subtitle: "沿 Blaster 的比赛结算，厘清玩法规则、播报条件和文本的对应关系，用四个比分验证完整分支。"
kind: "课程对读"
group: "Blaster · Teams"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Blaster Teams Cooldown Announcement 计分 平局 胜负 结算 边界"
status: "课程字幕与个人实现对读"
related: ["blaster-scoreboard-hydration"]
sources: [{"label":"个人实现 · 结算时选择团队或个人结果","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L783-L796"},{"label":"个人实现 · 团队比分的判定顺序","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L835-L858"},{"label":"个人学习仓库 · 本章完成提交","url":"https://github.com/X-Believer/EOS_Learning_Blaster/commit/d98edf8b65d840ae3c6b5c9de4d5544174dd843c"}]
---

假设团队赛结束时，红蓝两队一分未得。有人期待看到平局，也有人希望写「无人获胜」。两种文案会在 0∶0 争同一个结果，代码先判断哪项，就决定玩家最终看到什么。再拿一场双方各得两分的比赛对照，就能看出这条规则是否符合设计。

## 先决定这是哪种比赛

在冷却阶段，控制器获取 GameState 和本地 PlayerState。个人模式从领先玩家列表组织公告；团队模式由两队总分得出结论。代码先选择适用的规则，再把生成的文本交给同一个公告控件。若明明是一场团队赛却出现了某个个人名字，需要先查选择了哪条路径。[个人实现 · 结算时选择团队或个人结果](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L783-L796)

## 四组分数足以覆盖这里的设计决定

| 红队 | 蓝队 | 个人实现给出的结果 |
| --- | --- | --- |
| 0 | 0 | 无人获胜 |
| 2 | 2 | 两队平局 |
| 1 | 0 | 红队获胜 |
| 0 | 1 | 蓝队获胜 |

这个结果表已用独立脚本复算。0 比 0 同时满足“双零”和“相等”，仓库里先检查双零，所以它能面向玩家表达一种更具体的结论。若你希望全程互相牵制、无人得分也值得播报成平局，修改这一行结果和对应文案就可以让团队明确讨论规则取舍。[个人实现 · 团队比分的判定顺序](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L835-L858)

## 小数计分会改变哪项前提？

这个函数把 GameState 的浮点比分送入整型局部变量，再进行比较。当前加分函数每次加 1，整数例子与玩法吻合。若日后加入半分，0.5 比 0 在整数转换后会变成 0 比 0。比较所用的表示会改变胜负，即使比分栏看起来已经显示了正确的小数。扩展计分时，可以再补“红 0.5 蓝 0”和“红 1 蓝 0.5”两项，用来验证规则、公告和显示取整是否一致。

阅读定位为 Teams 第 8 节 10:18 至 16:18 附近的团队结算，末条字幕至 20:01。原始实现与本文的四个边界输入分别给出，半分属于本站提出的规则扩展练习。

