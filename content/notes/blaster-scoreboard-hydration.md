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

红队已拿到三分，一位玩家此时加入，HUD 却从零开始显示。红队再得一分，数字一下跳到 4。打开调试器时，可以同时看 `GameState` 的红队比分和 HUD 上的数字。如果前者早已是 3，先追控件第一次出现时到底从哪取值。后续进球能更新画面，也就有了一条可以和初始化作对照的路径。

## 游戏状态和界面各保存哪一种值？

GameState 中红蓝比分是可复制字段。服务端加分后会尝试更新本地 HUD；客户端收到变化，也在各自的 OnRep 中把**当前总分**交给控制器。因此一次从 0 跳到 4 的显示变化，可以来自一次把 4 写入控件的正常通知。观察时在同一个窗口同时记录 GameState 值与实际文本，两者相同或不同会导向完全不同的原因。[个人实现 · 队伍比分的复制字段](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Public/Game/BlasterGameState.h#L29-L46) · [个人实现 · 比分变更与通知](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/BlasterGameState.cpp#L38-L76)

一种很实用的观察，是在红队仍为三分时，切走再重新创建角色面板。屏幕重新出现后，比分是否能当场还原？如果它能读取游戏状态中已有的三分，首次进入和重建界面就能共享这条初始化逻辑。后续记分只需把最新总分同步到界面。

## 控件比复制晚到会怎样？

InitTeamScores 把两侧文本初始化为 0。设置具体比分的函数需要 HUD、面板和对应文本都已存在。假设红队分数 3 的更新先到，而文本还没建好；随后界面建好并执行初始化，它会显示默认的 0，直到之后的更新再写入总分。这里分析的是从个人代码可推导的一种执行顺序，未把它写成每次晚加入都会触发的故障。[个人实现 · 控件初始化与赋值](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L514-L548)

## 两种顺序应该得到同一个画面

可分别安排“面板先就绪、随后比分更新”和“比分先就绪、随后创建面板”。给两组相同的初始快照，例如红 3 蓝 1；在没有下一次得分之前，两个窗口都应显示 3 比 1。一个直接的改善思路是让面板在创建时读取当前 GameState，在随后的复制通知到达时更新同一组控件。这样整局即使再也无人得分，晚加入者依然有机会看到正确读数。

阅读定位为 Teams 第 6 节 11:14 与 17:48 附近的初始化与可见性通知（字幕至 21:03），以及第 7 节 02:24、05:32 附近的比分写入链（至 07:40）。

