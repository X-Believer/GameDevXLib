---
title: "队伍标记已经正确，为什么重生角色还穿默认颜色？"
subtitle: "对照设置队伍、复制通知和 Pawn 初始化三处入口，还原新角色怎样取得自己的表现。"
kind: "课程对读"
group: "Blaster · Teams"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Blaster Team PlayerState OnRep Pawn 重生 材质 Dissolve 队伍颜色"
status: "课程字幕与个人实现对读"
related: ["blaster-team-roster"]
sources: [{"label":"个人实现 · Team 设置与复制回调","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerState.cpp#L75-L92"},{"label":"个人实现 · Pawn 获取玩家状态后补查","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Character/BlasterCharacter.cpp#L573-L581"},{"label":"个人实现 · 常态与消融材质","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Character/BlasterCharacter.cpp#L746-L766"},{"label":"个人学习仓库 · 本章完成提交","url":"https://github.com/X-Believer/EOS_Learning_Blaster/commit/d98edf8b65d840ae3c6b5c9de4d5544174dd843c"}]
---

一位红队玩家倒下后重生，服务端名单仍把他列在红队，远端窗口里新角色却穿着默认材质。先对照两个对象的变化。`PlayerState` 留着玩家的队伍，新出现的 Pawn 拿着自己的网格，等两者都就绪才能把红色应用到这具新网格。

## 一个长期状态，两种到达顺序

Team 保存在 PlayerState；角色材质属于当前 Pawn。SetTeam 写入标记后，若已经能通过 GetPawn 取得角色，就立刻刷新。远端在 OnRep_Team 里尝试同样的表现更新。如果队伍值先到，Pawn 还没有就绪，这一次调用没有角色可以操作。个人实现在角色取得 PlayerState 时，又主动从其中读取 Team 并设置颜色。玩家换了一具角色，队伍即使没有变化，新角色也有机会得到完整外观。[个人实现 · Team 设置与复制回调](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerState.cpp#L75-L92) · [个人实现 · Pawn 获取玩家状态后补查](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Character/BlasterCharacter.cpp#L573-L581)

## 哪两块材质要一起检查？

SetTeamColor 对红、蓝分别指定常态材质，还设置相应的消融材质。日常跑动颜色正确，离场演出却突然换成另一种颜色，就该先比较这两个引用。NoTeam 分支使用原始常态材质并挑选默认消融材质。因此，截图只能证明某个时刻某项表现正确，很难单凭一帧决定 Team 复制是否正确。[个人实现 · 常态与消融材质](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Character/BlasterCharacter.cpp#L746-L766)

## 用一次重生排除误判

在两个窗口里记录玩家标识、Pawn 名称、Team 和最终应用的材质。先让同一个玩家完成分队，再让他重生，比较玩家标识相同、Pawn 改变的两行。若新 Pawn 已读到红队却一直显示默认材质，去查材质配置或应用入口；若它取到 NoTeam，继续查初始化次序。建议再单独播放离场表现，检查两种材质都使用正确的分支。

阅读定位为 Teams 第 3 节 02:58 至 05:11 附近的分队材质（字幕至 19:04），第 4 节 01:23、07:50 与 08:55 附近的消融材质与角色初始化（至 15:48）。

