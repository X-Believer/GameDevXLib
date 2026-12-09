---
title: "一次淘汰触发多种成就时，HUD 该先展示哪一条？"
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

<span id="一个包可以带多项但一帧只读一条" aria-hidden="true"></span>
## 合并打包的奖励如何拆解与排队

当玩家刚完成一次淘汰，这一击既可能落在快速连续淘汰的时间窗内，也可能让本命累计淘汰数跨过另一项奖励的门槛。在这样的场景下，服务端可以在同一次结算里保留多项结果，让每个满足的条件各自占一个位。结算流程依次处理多种条件并汇总后，把结果发给获奖玩家，而客户端拿到标记之后，才由播报队列安排玩家先看到哪条。[服务端累计多种条件](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Elimination/EliminationComponent.cpp#L49-L71)

> 这里的获奖玩家指本次获得淘汰记分的攻击者。服务端通过该攻击者的 PlayerState 调用 `Client_SpecialElim`，在比赛进行中就能发送标记。

客户端收到数据后，会逐位检查 16 位数据，将置位的标志拆成单项，再用每一项去表现表查找对应的图标和文字。随后表现队列通过计时器依次取出元素，如果在处理期间又有新的奖励到来，这些奖励只继续排队，不会打断当前流程；分数本身则在入队前就已经广播，因此玩家看到的计分变化与提示队列的推进是分开的。[从低位到高位解码](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Player/ShooterPlayerState.cpp#L106-L117) [依次消费播报队列](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Player/ShooterPlayerState.cpp#L120-L137) [用类型查询表现后入队](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Player/ShooterPlayerState.cpp#L169-L192)

<span id="用两个紧随其后的事件核对设计" aria-hidden="true"></span>
## 优先级排序、查表依赖与连发验证

从这套实现方式来看，单次消息中的显示次序实际上隐含了从低位到高位的规则。如果产品需求希望最稀有的一项先播，直接修改枚举位值会影响协议含义，更适合的做法是在解码之后，按明确的表现优先级重新排序。同时，每次新增标志时都应同步补齐表现数据，因为当前查表接口要求对应条目存在。[从低位到高位解码](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Player/ShooterPlayerState.cpp#L106-L117) [用类型查询表现后入队](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Player/ShooterPlayerState.cpp#L169-L192)

<span id="对读位置" aria-hidden="true"></span>

## 验收情景与课程定位

排查和核对这套设计时，可以将假设情景拆成连续事件来观察行为。例如先让一次结算同时产生两项奖励，再在第一条动画播放期间到来第三项，预期分数能及时更新，三条提示则依照队列顺序逐条出现。面对相同的标志组合时，也可以复查系统是逐次展示还是合并重复奖励，这项行为应当由交互需求决定，而不是因为后一条消息直接覆盖前一条。从课程字幕与源码线索来看，位操作位于第 09 章第 008 节 05:20，表现数据位于第 017 节 04:03，解码位于第 019 节 04:09，相关源码则对应 Shuyang Xing 个人学习仓库的提交 eb646e5。
