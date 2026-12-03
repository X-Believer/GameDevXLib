---
title: "房主换玩法再开一局，旧房间销毁前能创建新房间吗？"
subtitle: "沿 Blaster 的重建标记与完成回调，检查“一次点击只建立一间房”的顺序条件。"
kind: "课程对读"
group: "Blaster · Multiplayer Plugin"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Online Sessions DestroySession 重建会话 CreateSession 状态机 重试"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"Blaster · 发现旧会话后的控制流","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L20-L41"},{"label":"Blaster · 销毁完成后重建","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L175-L187"},{"label":"课程公开目录 · Stephen Ulibarri","url":"https://www.udemy.com/course/unreal-engine-5-cpp-multiplayer-shooter/"}]
---

同一位房主刚结束上一局，马上改选另一种玩法并主持。用户只点了一次，后台却需要先处置仍占着同一名称的旧会话，然后创建新会话。这里最值得拿笔跟一遍的是：调用“销毁”以后，这个函数接下来执行哪一行？

## 一次重建怎样保存意图？

个人仓库检测到已有 NAME_GameSession 时记录待重建标记、连接数和玩法，然后调用 DestroySession。等销毁成功并发现标记后，回调会先清标记，再用已保存的参数调用 CreateSession。这样异步跨越了原先的函数栈，创建新房的参数仍有明确来源。[Blaster · 发现旧会话后的控制流](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L20-L41) · [Blaster · 销毁完成后重建](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L175-L187)

当前提交还有一个容易错过的细节：旧会话分支调用 DestroySession 后没有立即返回，后面的正常创建路径仍可继续执行。因此仅看到“有重建回调”还不能证明旧房销毁完成之前没有发出创建请求。实际平台怎样处理这两次尝试，取决于回调时机和服务；本文指出的是直接可见的控制流。

## 用操作顺序验收

用测试替身让销毁回调先保持未完成，按一次“重新主持”，记录底层收到的操作。若设计要求串行，销毁完成前创建次数应为 0；完成后应为 1，且带新玩法。再把销毁结果改为失败，检查界面能否结束等待、下次尝试会否误用旧参数。这个测试比依赖本机网络恰好足够慢更容易复核。

阅读定位为插件章第 18 节的创建流程（字幕至 25:05）与第 26 节 07:01 附近的句柄管理和菜单整理（至 19:32），重建分支以个人仓库代码为准。
