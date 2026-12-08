---
title: "玩家进出房间几次以后，红蓝两队为什么越分越偏？"
subtitle: "对照 Blaster 的加入、开局补分与退出路径，推演一个五人房间的队伍名单。"
kind: "课程对读"
group: "Blaster · Teams"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Blaster Teams GameMode PostLogin Logout 玩家分队 PlayerState 名单 平衡"
status: "课程字幕与个人实现对读"
related: []
sources: [{"label":"个人实现 · 首次加入分队","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/TeamsGameMode.cpp#L13-L34"},{"label":"个人实现 · 离开时移出名单","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/TeamsGameMode.cpp#L36-L53"},{"label":"个人实现 · 开局补齐未分队玩家","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/TeamsGameMode.cpp#L55-L80"},{"label":"个人学习仓库 · 本章完成提交","url":"https://github.com/X-Believer/EOS_Learning_Blaster/commit/d98edf8b65d840ae3c6b5c9de4d5544174dd843c"}]
---

<span id="分到哪队和记进哪张表是两件事" aria-hidden="true"></span>
## 分队归属与名单记录的职责拆分

在 Blaster 的房间里，服务端每迎新玩家，都会把对方分到人数较少的一队；如果让一名蓝队玩家中途离开，再看下一位进来的玩家落到哪边，就能看出规则是否仍在沿用旧名单。顺着 GameMode 的登录与退出调用链排查，可以把问题拆成两个独立动作：确定该分到哪一队，以及把成员记录进哪张队伍数组。

PostLogin 在处理新玩家时，会先检查该玩家是否仍处于 NoTeam 状态。当需要分队时，服务端对比蓝队与红队当前的人数；人数持平时，当前个人实现会优先选择蓝队。随后，它既会设置 PlayerState 上的 Team，也会把这名玩家写入对应的队伍数组：前者用来回答“我是谁的队友”，后者则为下一次分队提供人数统计依据。到了开局阶段，游戏还会遍历 PlayerArray，对当时仍未分队的玩家执行同样的判断逻辑，而前置的 NoTeam 检查能让已经入队的玩家安全通过这个第二个入口。[个人实现 · 首次加入分队](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/TeamsGameMode.cpp#L13-L34) · [个人实现 · 开局补齐未分队玩家](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/TeamsGameMode.cpp#L55-L80)

<span id="把退出插进一串真实操作" aria-hidden="true"></span>
## 穿插退出的操作序列与核对方式

假设 A、B、C、D 按顺序进入空房间，按现有比较规则，蓝队会分到 A 和 C，红队会分到 B 和 D。接着 B 离开房间，Logout 应当把 B 从红队移除；之后 E 加入，红队人数随之恢复为 D 和 E 两人。如果 B 离开后仍被计入红队人数，系统就会把两队都看作两人，导致 E 在平局倾向蓝队的规则下被误分进蓝队。这条操作序列已经通过独立计数脚本重新核算，用于验证分队规则本身，与网络传输时机无关。[个人实现 · 离开时移出名单](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/TeamsGameMode.cpp#L36-L53)

## 调试面板该显示什么？

排查时，建议在服务端按加入顺序输出玩家标识、各自所属队伍以及两个队伍数组的成员名单。如果只打印队内人数，可能会漏掉“同一名玩家同时出现在红队和蓝队”的情况；如果只盯着角色外观变化，又容易把材质切换问题和分队逻辑问题混为一谈。完成名单核对后，还可以主动触发一次开局补齐流程，确认原有成员的队伍归属没有被重新分配。后续若需要按比分或技术水平做平衡，可以替换分队的选择策略，但两端数组对成员增减的维护仍然必须成立。

阅读定位为 Teams 第 1 节 07:57 附近的队伍名单（字幕至 13:22）和第 2 节 03:32、08:00、11:46 附近的分配与离开（至 14:34）。
