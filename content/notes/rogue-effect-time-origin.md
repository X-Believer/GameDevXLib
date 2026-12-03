---
title: "晚加入的队友，该从几秒开始显示灼烧倒计时？"
subtitle: "结合开始时间复制与服务器时钟，检查效果面板为何可能出现时间跳变。"
kind: "课程对读"
group: "ActionRoguelike · 持续效果"
categories: ["courses","engine","source"]
sourceAuthors: ["Tom Looman","Shuyang Xing"]
keywords: "Buff Duration ServerWorldTimeSeconds TimeStarted 状态倒计时 网络时钟"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"效果持续与周期定时器","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueActionEffect.cpp#L13-L29"},{"label":"剩余时间展示使用的时钟","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueActionEffect.cpp#L51-L60"},{"label":"动作开始时写入时间","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueAction.cpp#L8-L24"},{"label":"开始时间参与复制","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueAction.cpp#L65-L72"},{"label":"Tom Looman · 课程公开目录","url":"https://tomlooman.com/courses/unrealengine-cpp/"}]
---

服务器在第 100 秒开始一个 8 秒的灼烧，队友到第 103 秒才收到状态。若客户端从收到消息那一刻新开一个 8 秒倒计时，提示会比实际效果晚消失三秒。这里需要同步的事实是效果何时开始，而不是让每个客户端都持有相同的本地计时器。

## 展示剩余时间的公式

实现由持续时间与周期定时器分别承担结束和周期事件。界面读取剩余时间时，使用开始时间加持续时长，再减 GameState 提供的服务器世界时间，最后夹到零。尚未得到 GameState 的分支返回完整时长。依上例，当读取到服务器时间 103，面板应有 5 秒；超过 108 后显示 0。[效果持续与周期定时器](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueActionEffect.cpp#L13-L29) [剩余时间展示使用的时钟](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueActionEffect.cpp#L51-L60)

再往上一层看，TimeStarted 确实参与复制，但个人实现既在权限判断内赋值，又在判断后无条件写了一次本地 World 时间。因此，若客户端也走到启动路径，就可能与权威起始值产生竞争。出现跳变应先记录哪台机器在何时最后写入 TimeStarted，再判断是网络更新还是本地初始化造成。[动作开始时写入时间](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueAction.cpp#L8-L24) [开始时间参与复制](https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueAction.cpp#L65-L72)

## 让测试覆盖迟到的观察者

分别在效果开始时、已经过去一半时打开面板，再在中途加入一名客户端。记录原始开始时间、服务器估计时间、UI 剩余值和逻辑是否仍生效。把读取起点和显示逻辑分开，才能发现“结束时间正确、文字却刚从 8 秒开始”的问题。

## 对读位置

课程字幕定位到Lecture 18 第 02 节 12:31 的效果启动、Lecture 25 第 03 节 03:00 的服务器时间。源码链接固定在 Shuyang Xing 的个人学习提交 be43c84。
