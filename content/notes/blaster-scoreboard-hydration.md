---
title: "中途加入时比分是零，下一次得分却突然跳到四，先查哪里？"
subtitle: "从 GameState 的真实比分到 HUD 的初始化文本，沿两个时序入口排查第一帧的读数。"
kind: "课程对读"
group: "Blaster · Teams"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Blaster Teams Score GameState HUD 中途加入 复制比分 OnRep 初始化 快照"
status: "课程字幕与个人实现对读"
related: ["blaster-match-state-hud","blaster-team-result-boundaries"]
sources: [{"label":"个人实现 · 队伍比分的复制字段","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Public/Game/BlasterGameState.h#L29-L46"},{"label":"个人实现 · 比分变更与通知","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/BlasterGameState.cpp#L38-L76"},{"label":"个人实现 · 控件初始化与赋值","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L514-L548"},{"label":"个人学习仓库 · 本章完成提交","url":"https://github.com/X-Believer/EOS_Learning_Blaster/commit/d98edf8b65d840ae3c6b5c9de4d5544174dd843c"}]
---

红队已经拿到 3 分，一位玩家此时中途加入对局，HUD 上的比分却从 0 开始显示；等红队再得 1 分，界面上的数字一下跳到了 4。遇到这种现象，先检查界面首次出现时的取值来源，再对照后续得分时的更新路径，往往比盲目猜哪段复制丢了包更快定位问题。

<span id="游戏状态和界面各保存哪一种值" aria-hidden="true"></span>
## 对比 GameState 与 HUD 的当前值，区分初始化与后续更新

打开调试器时，可以把 `GameState` 里的红队比分和 HUD 控件显示的实际数字放在同一个观察窗口里同时查看。如果 `GameState` 本身就已经是 3，就先顺着控件第一次出现时的链路追查，看看它到底从哪里读取初始值；随后发生的进球事件能触发一次画面更新，正好作为一条可与初始化相互对照的参考路径。

`GameState` 中的红蓝比分属于可复制字段。服务端在加分后会尝试更新本地 HUD，而各个客户端在收到复制变化后，也会在各自的 `OnRep` 回调里把当前总分交给控制器。正因为如此，界面上出现一次从 0 直接跳到 4 的变化，完全可能来自一次把 4 写入控件的常规通知，不一定代表之前少算了分数。同时记录 `GameState` 的数值与控件上的实际文本后，两者是否一致会指向截然不同的排查方向。 [个人实现 · 队伍比分的复制字段](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Public/Game/BlasterGameState.h#L29-L46) · [个人实现 · 比分变更与通知](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/BlasterGameState.cpp#L38-L76)

<span id="控件比复制晚到会怎样" aria-hidden="true"></span>
## 从面板重建与初始化时序入手，让不同到达顺序得到同一画面

一个很实用的排查动作，是在红队仍为 3 分时，先切走再重新创建角色面板，观察屏幕重新出现后比分能否当场还原。如果面板在创建时就能读取 `GameState` 中已有的 3 分，首次进入和重建界面就可以共用同一条初始化逻辑，之后的记分事件只需把最新总分同步到界面即可。

以 `InitTeamScores` 把两侧文本初始化为 0 为例，负责写入具体比分的逻辑通常依赖 HUD、面板以及对应文本控件均已就绪。假设一种可从个人代码推导出的假设顺序：红队得分为 3 的更新先到达，而对应的文本控件尚未创建完成；随后界面创建并执行初始化，画面就会先显示默认的 0，直到之后的得分更新再次写入总分。这只是由该时序推导出的可能性，并不是每次晚加入都会必然触发的故障。 [个人实现 · 控件初始化与赋值](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L514-L548)



## 两种顺序应该得到同一个画面

要验证两种时序是否稳妥，可以分别安排“面板先就绪、随后比分更新”与“比分先就绪、随后创建面板”两组对照，例如都传入红 3 蓝 1 的初始快照。在没有下一次得分之前，两个窗口都应当显示 3 比 1。一种直接的改进思路是让面板在创建时主动读取当前 `GameState`，并在随后的复制通知到达时更新同一组控件；这样即便整局比赛再也没有人得分，晚加入的玩家依然有机会看到正确的比分。相关初始化与可见性通知可参考 Teams 第 6 节 11:14 与 17:48 附近内容（字幕至 21:03），比分写入链则可对照第 7 节 02:24、05:32 附近内容（至 07:40）。
