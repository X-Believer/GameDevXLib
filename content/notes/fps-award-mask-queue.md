---
title: "一次淘汰触发三种成就，HUD 应该显示哪一条？"
subtitle: "用位标记表达同时满足的条件，再让表现队列决定出现顺序。"
kind: "课程对读"
group: "FPSMultiplayer · 战斗播报"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "位掩码 ENUM_CLASS_FLAGS UI FIFO 称号 奖章"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label":"服务端累计多种条件","url":"https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Elimination/EliminationComponent.cpp#L49-L71"},{"label":"从低位到高位解码","url":"https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Player/ShooterPlayerState.cpp#L106-L117"},{"label":"依次消费播报队列","url":"https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Player/ShooterPlayerState.cpp#L120-L137"},{"label":"用类型查询表现后入队","url":"https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Player/ShooterPlayerState.cpp#L169-L192"},{"label":"Stephen Ulibarri · 课程公开目录","url":"https://www.udemy.com/course/ue5-first-person-shooter/"}]
---

玩家刚完成一次淘汰。这一击既落在快速连续淘汰的时间窗里，也让本命累计达到另一项奖励的门槛。服务端可以在同一次结算里保留两条结果，每个满足的条件都占一个位。客户端拿到标记之后，才由播报队列安排玩家先看到哪条。

## 一个包可以带多项，但一帧只读一条

结算依次处理多种条件，汇总后发送给获奖玩家。客户端逐位检查 16 位数据，将置位的标志拆成单项，再用每一项去表现表查图标和文字。表现队列通过计时器依次取出元素，处理期间到来的奖励只继续排队，分数本身则在入队前就已广播。[服务端累计多种条件](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Elimination/EliminationComponent.cpp#L49-L71) [从低位到高位解码](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Player/ShooterPlayerState.cpp#L106-L117) [依次消费播报队列](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Player/ShooterPlayerState.cpp#L120-L137) [用类型查询表现后入队](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Player/ShooterPlayerState.cpp#L169-L192)

这套实现隐含了一个内容规则：同一次消息中的显示次序是从低位到高位。产品如果要求“最稀有的一项先播”，修改枚举位值会影响协议含义，更适合在解码后按明确的表现优先级排序。新增标志时还应同步补齐表现数据，当前查表接口要求条目存在。[从低位到高位解码](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Player/ShooterPlayerState.cpp#L106-L117) [用类型查询表现后入队](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Player/ShooterPlayerState.cpp#L169-L192)

## 用两个紧随其后的事件核对设计

先让一次结算同时产生两项，再在第一条动画期间到来第三项。预期分数能及时更新，三条提示依照队列顺序逐条出现。用相同的标志组合复查一次，看看系统是逐次展示还是合并重复奖励；这应由交互需求决定，而不应由后一条消息覆盖前一条。

## 对读位置

课程字幕定位到第 09 章第 008 节 05:20 的位操作、第 017 节 04:03 的表现数据、第 019 节 04:09 的解码。源码链接固定在 Shuyang Xing 的个人学习提交 eb646e5。
