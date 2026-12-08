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

想象这样一个多人对战的常见异常：玩家在结算画面出现前点击了退出，场景里的角色确实消失了，但排行榜的领先者名单里却还挂着这个人的名字。出现这种现象，是因为在比赛逻辑中，“玩家不再属于本局”和“客户端正在关闭当前会话”属于两项不同的职责。仅仅让本地界面切回主菜单，只能说明客户端完成了画面跳转，并不能证明服务端已经妥善清理了该玩家的比赛状态。

<span id="哪个状态阻止了普通重生" aria-hidden="true"></span>

## 区分正常阵亡与主动退出的状态流转

要让服务端在销毁会话前完成状态清理，退场流程需要引入明确的状态标记。当玩家在界面上点击退出（Return）时，菜单会先禁用该按钮防止重复触发，随后通过角色发起 `ServerLeaveGame` 请求，并挂起等待角色发出的本地离开通知。 [Blaster · 菜单请求角色退出并等待通知](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/HUD/ReturnToMainMenu.cpp#L105-L132)

拥有权威判定的服务端 GameMode 收到请求后，会先把该玩家移出领先者名单，再让角色执行带有离开标记（leaving flag）的淘汰结束流程。 [Blaster · 服务端清理领先名单](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/BlasterGameMode.cpp#L154-L167) 等到淘汰计时结束时，状态分支便会显现：普通的淘汰流程可以正常向服务端请求重生；而带有离开标记且受本地控制的角色，则会转而广播 `OnLeftGame` 通知。 [Blaster · 区分重生与本地离开完成](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Character/BlasterCharacter.cpp#L662-L674) 本地菜单只有在接收到这一通知后，才会真正开始销毁在线会话。

<span id="用两种离场做回归" aria-hidden="true"></span>

## 围绕调用链与课程进度的验证建议

为了确保这条退出链路在各种边界条件下都能按预期工作，本文基于上述调用顺序整理了一组回归测试建议。你可以让同一名玩家在单局内先后经历一次普通淘汰与主动退出，观察系统在两条路径下的具体表现：

> 测试前让这名玩家先进入领先者名单，并保持足够的领先优势，让一次普通淘汰后仍应留在名单里。无 Pawn 的用例保留有效的 PlayerController。

* **第一阶段（普通淘汰）：** 确认角色淘汰并重生后，服务端领先者名单依然保留该玩家，本地既不会触发离开通知，也不会把用户踢回主菜单。
* **第二阶段（主动退出）：** 确认服务端已将其移出领先者名单，计时结束后不会再为该玩家安排新的重生角色，且本地离开通知与会话销毁各自只执行一次。
* **加载空窗检查：** 专门测试场景加载与界面交接期间、场上尚无可用 Pawn 时的表现，确认退出按钮在无法获取有效角色时能够正确恢复可用状态。

## 课程时间定位

如果你想对照具体的工程实现与代码细节，可以在课程 More Multiplayer Features 中按以下时间点定位：第 2 节讲解了完整的离开游戏流程（字幕至 18:55），第 3 节则可在 11:00 附近找到关于离开完成通知的解析（字幕至 32:01）。
