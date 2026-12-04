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

Blaster 的服务器每来一位玩家，就把他分给人数少的一队。可以在中间让一名蓝队玩家退出，再观察下一位玩家去了哪里。如果退出的人仍挂在数组里，分队规则就会拿旧名单继续判断。顺着 GameMode 的登录和退出调用看，就知道应该在两处分别核对什么。

## 分到哪队，和记进哪张表，是两件事

PostLogin 先查看玩家是否仍为 NoTeam。需要分队时比较蓝队与红队的人数；人数相同，个人实现优先选蓝。它既设置 PlayerState 的 Team，也把该玩家加入相应队伍数组。前者回答“我是谁的队友”，后者用于下一次决策中的人数统计。开局时还会遍历 PlayerArray，为当时仍未分队的人执行同一条件。这个前置判断让已经入队的人可以安全经过第二个入口。[个人实现 · 首次加入分队](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/TeamsGameMode.cpp#L13-L34) · [个人实现 · 开局补齐未分队玩家](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/TeamsGameMode.cpp#L55-L80)

## 把退出插进一串真实操作

让 A、B、C、D 依次进入空房。依照当前比较规则，蓝队有 A、C，红队有 B、D。此时 B 离开，Logout 应从红队移除 B；下一位 E 加入后，红队恢复为 D、E。若 B 仍被统计，两队看上去都是两人，E 就会被误分到蓝队。此序列已用独立计数脚本复算，验证的是分队规则，与网络传输时机无关。[个人实现 · 离开时移出名单](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/TeamsGameMode.cpp#L36-L53)

## 调试面板该显示什么？

建议在服务端按加入顺序打印玩家标识、分到的队和两个数组的成员。只打印人数会漏掉“同一人既在红队又在蓝队”；只看角色外观又会把材质切换问题混进分队问题。最后主动触发一次开局补齐路径，检查原有成员的队伍没被重新分配。比分或技术水平也要平衡时，可以替换分队的选择策略，两端的成员维护仍然需要成立。

阅读定位为 Teams 第 1 节 07:57 附近的队伍名单（字幕至 13:22）和第 2 节 03:32、08:00、11:46 附近的分配与离开（至 14:34）。

