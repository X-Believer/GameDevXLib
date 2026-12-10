---
title: "好友已经建房，为什么我的搜索列表仍找不到同一场比赛？"
subtitle: "拆开建房发布条件、搜索范围与业务玩法筛选，逐层观察房间从哪里消失。"
kind: "课程对读"
group: "Blaster · Multiplayer Plugin"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Online Sessions LAN Presence 广告 会话查询 MatchType 搜索过滤"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"Blaster · 建房发布属性","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L42-L54"},{"label":"Blaster · 搜索请求设置","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L63-L82"},{"label":"Blaster · 从候选中选择玩法","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L100-L120"},{"label":"课程公开目录 · Stephen Ulibarri","url":"https://www.udemy.com/course/unreal-engine-5-cpp-multiplayer-shooter/"}]
---

当联机测试的队友反馈“大厅里刷不出你开的房间”时，程序界面往往只会在列表末尾给出一个“搜索结束”的提示。对于前端菜单而言，这句提示掩盖了两种截然不同的故障链路：一种是底层平台根本没有向客户端返回该会话，另一种则是平台已经拉取到了房间信息，但游戏菜单的业务筛选逻辑把它过滤掉了。如果只看最终空荡荡的列表，开发者很难分辨问题究竟卡在平台检索阶段还是本地匹配阶段。

<span id="平台检索之前房主发布了哪些信息" aria-hidden="true"></span>

## 房主广播与查找端检索的条件对齐

当确认建房端已正常对外广播后，第二步需要转向查询端，检查平台查询条件是否与建房端对齐。在该版本的插件实现中，建房端与查找端各自独立配置查询与发布参数：

* **房主发布配置**：系统依据当前使用的子系统是否为 `NULL` 来决定是否启用 LAN 局域网模式，同时配置公开连接数、是否开启广播、Presence 状态，并在条件可用时启用 Lobby 选项。此外，房主还会通过 `MatchType` 字段记录并广播当前选定的游戏玩法。[Blaster · 建房发布属性](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L42-L54)
* **查找端检索配置**：加入方同样通过子系统判断 LAN 查询模式，并在发起搜索请求时设定 Presence 过滤条件以及最大返回结果数。[Blaster · 搜索请求设置](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/MultiplayerSessionsSubsystem.cpp#L63-L82)

只有当两端的模式与状态范围相互兼容、平台成功将房主的会话纳入候选集之后，菜单层的玩法过滤才有机会生效。需要留意的是，上述接口逻辑均基于特定固定提交版本的代码实现，实际接入不同线上服务或切换引擎版本时，仍需分别进行针对性验证。

<span id="把一次查找拆成两组计数" aria-hidden="true"></span>

## 用双重计数定位会话排查路径

在排查此类联机故障时，可以把单次搜索拆解为“平台返回候选数”与“业务匹配命中数”两组独立的计数来进行对照。开发者可以尝试建立两个发布不同 `MatchType` 的测试房间，随后观察搜索接口回调中的两项指标变化：

1. **候选数为 0**：如果平台层没有返回任何房间记录，说明请求尚未触及业务过滤环节，应当优先核对基础网络环境以及查询请求中的 LAN、Presence 等检索设置。
2. **候选数为 2，匹配数为 0**：这表明底层平台已经顺利拉取到了两个测试会话，但没有一项携带当前菜单期望的玩法标识，此时应当重点比对房主写入的广告键名与键值是否与查找端一致。
3. **匹配数为 1，但仍未进入地图**：如果筛选已经命中目标房间，客户端却没有顺利切换进游戏场景，排查重心则应转向后续的加入会话回调结果与连接地址解析。[Blaster · 从候选中选择玩法](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Plugins/MultiplayerSessions/Source/MultiplayerSessions/Private/Menu.cpp#L100-L120)

若需要对照源码细节与会话状态机，可结合课程的插件章节进行定位：第 4 节介绍了在线子系统的基础概念（字幕至 09:32），第 5 节梳理了完整的会话建立与查询流程（字幕至 06:06），而第 11 节在 07:10 附近专门对照了建房时所选的 `MatchType` 参数（字幕至 21:20）。具体的发布设置与查询条件组合，均以该仓库对应版本为准。
