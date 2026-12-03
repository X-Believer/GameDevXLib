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

一位客人离开时，房主应能继续管理自己的世界；房主结束监听会话时，却需要处理服务器这一侧的收尾。两个人点的是同一枚退出按钮，成功结果不能无条件执行同一条本地返回指令。

## 完成回调怎样判断角色？

个人实现先检查销毁结果。失败时恢复返回按钮；成功时在当前世界尝试取得权威 GameMode。存在时走 ReturnToMainMenuHost，由主机处理返回；否则通过玩家控制器发起客户端返回。这个分支是在结果已经确定后才执行，界面不需要通过按钮名称或菜单展示文案猜测当前身份。[Blaster · 销毁结果与两种退出路径](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/HUD/ReturnToMainMenu.cpp#L78-L110)

## 还要测试“打开后又取消”的路径

MenuSetup 会调整输入焦点并监听销毁会话通知。MenuTeardown 删除控件、恢复游戏输入，并移除按钮与子系统上的相应绑定。如果测试从不重复开关菜单，重复订阅或旧界面残留很难显现。可在主持端与客人端各做一次“打开、取消、再次打开并退出”，观察每次服务完成只触发一次返回，并在故意返回失败时允许用户再试。[Blaster · 安装退出菜单与订阅](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/HUD/ReturnToMainMenu.cpp#L11-L44) · [Blaster · 卸载时清理按钮和会话订阅](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/HUD/ReturnToMainMenu.cpp#L46-L69)

阅读定位为 More Multiplayer Features 第 1 节 19:50 附近的销毁回调绑定（字幕至 26:38），第 2 节 05:39 附近的菜单打开与离开流程（至 18:55）。退出后其他人的完整联网体验仍需用真实多人对局验收。
