---
title: "房间建好了，为什么房主还需要单独打开监听大厅？"
subtitle: "区分在线会话登记与服务器世界旅行，追踪菜单参数何时变成承载联机玩家的地图。"
kind: "课程对读"
group: "Blaster · Lobby Travel"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Blaster Lobby ServerTravel Listen Server 路径 游戏世界 在线会话"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"Blaster · 菜单保存大厅路径","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L11-L18"},{"label":"Blaster · 创建成功后服务端旅行","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L75-L96"},{"label":"Blaster · 客户端使用解析出的地址","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L123-L139"},{"label":"课程公开目录 · Stephen Ulibarri","url":"https://www.udemy.com/course/unreal-engine-5-cpp-multiplayer-shooter/"}]
---

一条房间记录可以在搜索列表中出现，可连接进来的人需要一个正在运行的服务器世界。课程把创建会话与打开大厅排成两个步骤，正好能用来解释为何“房间列出来了”还不能证明玩家一定能进入关卡。

## 路径是谁选的？

MenuSetup 接收大厅资源路径，将它加工成带 ?listen 的旅行地址并保存在菜单中。完成回调收到创建成功后，取得当前世界并发起 ServerTravel。客户机加入时走另一条路径：它使用从在线会话接口解析出的地址。若让客户端也随手打开一个同名本地地图，双方看到的布景可以相同，却不能由此推断他们处在同一局。[Blaster · 菜单保存大厅路径](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L11-L18) · [Blaster · 创建成功后服务端旅行](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L75-L96) · [Blaster · 客户端使用解析出的地址](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L123-L139)

## 怎么验证两次成功各自代表什么？

做一次双客户端练习，记录房主收到建房成功的时刻与进入大厅的时刻，再由另一位玩家加入。验收时在大厅服务端观察玩家名单是否新增，并在客户端确认实际世界和本地控制器已经就绪。若房主收到成功回调但本地世界没有改变，先检查大厅资产路径与旅行调用；若大厅已经运行但客户仍不在名单中，再查加入与连接。

阅读定位为插件章第 25 节 03:20 附近的 PathToLobby 与服务器旅行（字幕至 07:02），以及第 23 节的到场玩家跟踪（至 19:31）。
