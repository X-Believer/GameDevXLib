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

联机开发里常会遇到一个让人困惑的画面：玩家在搜索列表里已经刷出了房间记录，点击加入却迟迟进不去，或者进去后发现彼此并不在同一张地图里。出现这种落差，是因为“发布一条可被搜索到的房间记录”和“启动一个真正能接收连接的服务器世界”是两件独立的事情。课程特意把创建会话与打开大厅拆成两个前后衔接的步骤，恰好把这两个关键里程碑之间的断层摆到了台面上。

<span id="路径是谁选的" aria-hidden="true"></span>

## 大厅地图路径由谁决定，客户端又凭什么连接？

在房主这一侧，加载哪张大厅地图并不是靠客户端临时猜测，而是由菜单初始化阶段提前配置好的。`MenuSetup` 接收传入的大厅资产路径，在路径后拼接 `?listen` 参数，并将组装好的旅行地址保存在菜单对象中。 [Blaster · 菜单保存大厅路径](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L11-L18)等到会话创建的完成回调确认建房成功后，房主才会获取当前世界实例，并调用 `ServerTravel` 跳转到这个带监听标记的大厅地址。 [Blaster · 创建成功后服务端旅行](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L75-L96)

加入房间的客户端走的是完全不同的解析逻辑。客户端不会自行拼接本地地图路径去打开关卡，而是通过在线会话接口解析出目标房主的连接地址再发起连接。 [Blaster · 客户端使用解析出的地址](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L123-L139)假如在测试中让客户端也随手打开一张同名的本地地图，虽然双方屏幕上看到的场景布景可以一模一样，但这只能说明加载了相同的资源，并不能由此推断两人正处在同一局联机游戏中。

<span id="怎么验证两次成功各自代表什么" aria-hidden="true"></span>

## 拆分验证两个里程碑与常见排查方向

要确认建房与开图是否都真正落地，可以安排一次双客户端练习，把“会话建好”和“大厅就绪”拆开观察：

1. **记录房主侧的两个时间点**：分别记下房主收到会话创建成功回调的时刻，以及本地世界实际切换到大厅地图的时刻。
2. **核对双端的真实连接状态**：让另一位玩家加入后，在大厅服务端观察玩家名单是否确实新增了该成员；同时在加入端的客户端确认，新的实际世界与本地控制器都已经初始化就绪。

排查异常时，也可以顺着这两个阶段的边界来缩小范围。如果房主已经收到创建成功的回调，本地世界却始终没有发生切换，应当优先检查传入的大厅资产路径以及随后的 `ServerTravel` 旅行调用；如果监听大厅已经正常运行，新加入的玩家却始终没有出现在服务端的玩家名单里，则要把排查重心转向客户端的加入会话与网络连接流程。

## 课程阅读定位

如果希望结合课程源码和演示进一步对照，可以查看插件章第 25 节 03:20 附近关于 `PathToLobby` 与服务器旅行的讲解（字幕延续至 07:02），以及第 23 节中关于到场玩家跟踪的内容（讲解至 19:31）。
