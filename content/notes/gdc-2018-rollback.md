---
title: "把七帧历史塞进一帧预算：NetherRealm 的回滚网络"
subtitle: "锁步换成预测后，输入节奏稳定了，CPU 却必须在下一次出画前补算历史。"
kind: "GDC 精读"
group: "GDC 2018"
year: "2018"
categories: ["gdc","engine"]
keywords: ["NetherRealm","8 Frames in 16ms","rollback","回滚","确定性","格斗","输入延迟","Mortal Kombat X"]
speakers: ["Michael Stallone"]
status: "全场转录精读"
sources: [{"label":"GDC 官方录像","url":"https://www.youtube.com/watch?v=7jb0FOcImdg"},{"label":"大会原始讲义","url":"https://media.gdcvault.com/gdc2018/presentations/Stallone_Michael_8FramesIn16ms.pdf"},{"label":"社区机器转录","url":"https://dklassic.github.io/GDC-transcript/?v=7jb0FOcImdg"}]
related: ["gdc-2018","gas-5"]
---

**阅读依据**　Michael Stallone 复盘《真人快打 X》上线后替换联网模型的工程经历。通读整场英文机器转录，包括最后关于 PC 性能与存档大小的问答，至约 59:27；对照大会原始讲义中的时间线与存档策略。下列实现数字属于这套 60 Hz、两人点对点的格斗游戏。[官方录像](https://www.youtube.com/watch?v=7jb0FOcImdg) · [大会讲义](https://media.gdcvault.com/gdc2018/presentations/Stallone_Michael_8FramesIn16ms.pdf) · [转录](https://dklassic.github.io/GDC-transcript/?v=7jb0FOcImdg)

## 玩家在练习的是按键节奏

在锁步版本里，两台机器都要等齐某帧的手柄输入，才推进这一帧。远端延迟波动时，本地按键与招式出手之间的间隔也会变。一个玩家已经掌握连段的节奏，却要按当场的延迟重新学一遍。改动后的方案保留三个固定输入延迟帧，先推进模拟，必要时最多回滚七帧。固定下来的等待让练习更容易迁移到另一场比赛；代价是本地有时会先看见错误的远端姿势。[录像 03:00–11:59](https://www.youtube.com/watch?v=7jb0FOcImdg&t=180s)

“八帧”指七次历史补算加一次当前帧。中间结果服务于下一步模拟，最终画面只渲染一次。如果碰撞伤害要读取手骨位置，那么关掉补算阶段的 IK 可能改变命中结果；如果粒子只负责显示，把它完全重演七次又会浪费预算，甚至导致视觉跳变。优化从画出依赖开始：哪份数据决定下一步规则，哪份数据只需在出画前准备好？团队给影响玩法的状态保留确定性，又按对象所需的视觉连贯程度决定特效何时重算。[录像 12:00–18:59](https://www.youtube.com/watch?v=7jb0FOcImdg&t=720s) · [程序系统与 IK 43:00–47:45](https://www.youtube.com/watch?v=7jb0FOcImdg&t=2580s)

## 少存一帧，为什么有时更快、有时更慢

两端只交换手柄输入。历史里，双方输入都已知的最近一帧可以作为可靠的恢复点。总是保存它，能压低最坏情况下的存档成本；如果后面多帧的预测恰好成立，每次仍从这个较远的位置恢复，就多做了许多补算。团队后来用空余预算保存推测中的状态，优先选较靠近已确认帧的位置。远端输入到达、证明此前预测一致时，这份存档才有用。讲者报告推测存档让他们的回滚次数减少约三成，特别缓解了旧确认帧即将滑出窗口引发的回滚。这个数字衡量回滚次数，不能直接换算成总帧耗时收益。[录像 30:00–31:40](https://www.youtube.com/watch?v=7jb0FOcImdg&t=1800s) · [推测存档 41:20–43:24](https://www.youtube.com/watch?v=7jb0FOcImdg&t=2480s)

## 压测过于苛刻，还是它恰好抓住了线上问题？

团队造了一个开关，让每一帧都回退七帧再算回来。内部 QA 发现实际操作远比这个基准顺畅，因为人不会每帧都改变按键。但公开测试又带来意外：实战里竟真的出现一端长时间处于最大回滚距离。帧耗时增加使两端的进度差继续扩大，下一帧承担更深的回滚，进而变得更慢。最终需要微调领先一端的节奏，让双方重新靠近。同一个压测模式可以测出成本上限，实战发生的频率和成因仍得由遥测回答。[录像 36:48–41:40](https://www.youtube.com/watch?v=7jb0FOcImdg&t=2208s)

## UE 实验：复现第一处分歧

给一个最小双人对局记录双方逐帧输入、它们抵达的帧号、随机种子与构建版本。在本地离线跑两遍相同输入，一次按时交付，一次让某次格挡晚三帧到达。每个已确认帧分别比较两名角色的位置、动作阶段、生命值与随机数状态。第一处不同出现在命中判定之前还是之后，比最终血量相差多少更能缩小排查范围。

然后只添加一项画面表现，例如格挡火花。重复补算同一历史帧，观察它是否反复创建、发声或闪动，同时确认权威生命值和动作阶段仍然一致。讲者的离线重放能不断插入新检查点重新定位错误，前提是连输入到达节奏也能复现；如果原型尚不满足确定性，先定位两次相同输入为何产生分歧。[录像 42:54–45:46](https://www.youtube.com/watch?v=7jb0FOcImdg&t=2574s)
