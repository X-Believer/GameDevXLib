---
title: "同一个返回主菜单按钮，为什么房主和客人走不同出口？"
subtitle: "读清会话销毁后的主机与客户端分支，以及重新打开退出菜单时委托如何配对清理。"
kind: "课程对读"
group: "Blaster · Returning to Menu"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Blaster MainMenu ReturnToMainMenuHost ClientReturnToMainMenu DestroySession 委托解绑"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"Blaster · 安装退出菜单与订阅","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/HUD/ReturnToMainMenu.cpp#L11-L44"},{"label":"Blaster · 卸载时清理按钮和会话订阅","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/HUD/ReturnToMainMenu.cpp#L46-L69"},{"label":"Blaster · 销毁结果与两种退出路径","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/HUD/ReturnToMainMenu.cpp#L78-L110"},{"label":"课程公开目录 · Stephen Ulibarri","url":"https://www.udemy.com/course/unreal-engine-5-cpp-multiplayer-shooter/"}]
---

联机对局中，同一套暂停界面往往要同时服务监听主机和普通客人。玩家按下的虽然是同一个“返回主菜单”按钮，但两种身份离场时涉及的职责并不相同：客人退出后，房主仍需继续维持当前世界的运行；而监听房主一旦决定结束会话，就必须一并处理服务器侧的收尾工作。因此，当会话销毁成功时，程序不能直接执行同一条本地返回指令。

<span id="完成回调怎样判断角色" aria-hidden="true"></span>

## 在销毁完成回调里区分两端出口

根据个人实现逻辑，身份分流并不放在界面交互层，而是在会话销毁的完成回调中才进行判断。这样一来，菜单界面无需依赖按钮名称或展示文案来推测当前玩家的联机身份。

回调执行时的具体处理流程如下：

1. **检查销毁结果**：如果会话销毁失败，直接恢复返回按钮的可交互状态，让玩家能够重新尝试。
2. **判断权威模式**：若销毁成功，程序会尝试在当前世界中获取权威的 `GameMode`。
3. **选择对应出口**：当权威 `GameMode` 存在时，调用 `ReturnToMainMenuHost`，由主机端处理返回流程；若不存在，则通过玩家控制器走客户端的返回路径。 [Blaster · 销毁结果与两种退出路径](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/HUD/ReturnToMainMenu.cpp#L78-L110)

<span id="还要测试打开后又取消的路径" aria-hidden="true"></span>

## 把“打开后取消”纳入测试与参考定位

除了正常退出的分支，界面生命周期中的事件清理同样影响退出行为的稳定性。在菜单初始化阶段，`MenuSetup` 会调整输入焦点并监听销毁会话的通知；而在菜单关闭阶段，`MenuTeardown` 负责移除界面控件、恢复游戏输入模式，并解绑按钮与子系统上的相关事件。 [Blaster · 安装退出菜单与订阅](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/HUD/ReturnToMainMenu.cpp#L11-L44) · [Blaster · 卸载时清理按钮和会话订阅](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/HUD/ReturnToMainMenu.cpp#L46-L69)如果在测试时只测一次打开并直接退出，重复订阅或旧界面残留的问题将很难暴露。

建议在主持端与客人端分别执行一遍“打开菜单、取消关闭、再次打开并点击退出”的完整操作，以此验证两点核心表现：其一，单次会话销毁完成只会触发一次返回动作；其二，在刻意制造销毁失败的情况下，界面允许用户再次发起尝试。

## 课程阅读定位

相关实现细节可对照课程 *More Multiplayer Features* 进行定位：第 1 节在 19:50 附近讲解了销毁回调的绑定逻辑（字幕延续至 26:38），第 2 节则在 05:39 附近演示了菜单打开与离开的完整流程（持续至 18:55）。此外，单端退出后其余在线玩家的完整联网体验，仍需通过真实的多人对局来进行最终验收。
