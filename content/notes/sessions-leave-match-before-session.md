---
title: "点击退出时，为什么要先让比赛知道玩家已经离开？"
subtitle: "跟踪角色退出、排行清理、本地通知与销毁在线会话的先后关系。"
kind: "课程对读"
group: "Blaster · Returning to Menu"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Blaster 退出比赛 ServerLeaveGame PlayerLeftGame OnLeftGame 排行清理 会话销毁"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"Blaster · 菜单请求角色退出并等待通知","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/HUD/ReturnToMainMenu.cpp#L105-L132"},{"label":"Blaster · 服务端清理领先名单","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/BlasterGameMode.cpp#L154-L167"},{"label":"Blaster · 区分重生与本地离开完成","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Character/BlasterCharacter.cpp#L662-L674"},{"label":"课程公开目录 · Stephen Ulibarri","url":"https://www.udemy.com/course/unreal-engine-5-cpp-multiplayer-shooter/"}]
---

玩家在结算前点退出，角色消失了，但领先者名单里还留着他的名字。对于比赛逻辑，“不再属于本局”和“这个客户端正在关闭会话”是两项不同的工作，单靠切到主菜单不能证明前一项已经完成。

## 哪个状态阻止了普通重生？

退出按钮先禁用，向角色请求 ServerLeaveGame，并等待角色发出本地离开通知。服务端 GameMode 移出领先玩家记录，让角色走带离开标记的结束流程。计时结束时，普通结束可以请求重生；带离开标记且是本地控制的角色会触发 OnLeftGame。菜单收到通知才转去销毁会话。[Blaster · 菜单请求角色退出并等待通知](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/HUD/ReturnToMainMenu.cpp#L105-L132) · [Blaster · 服务端清理领先名单](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/BlasterGameMode.cpp#L154-L167) · [Blaster · 区分重生与本地离开完成](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Character/BlasterCharacter.cpp#L662-L674)

## 用两种“离场”做回归

让同一玩家先经历一次普通结束和重生，再做一次主动退出。分别观察服务端领先者名单、是否安排重生、本地离开通知和会话销毁次数。第一条路径不应把用户踢回菜单；第二条路径不应又安排一个新角色。再测试没有可用 Pawn 时按钮是否恢复，才能覆盖加载和界面交接之间的空窗。以上是一组按调用链设计的检查步骤。

阅读定位为 More Multiplayer Features 第 2 节的离开游戏流程（字幕至 18:55）与第 3 节 11:00 附近的离开完成通知（字幕至 32:01）。
