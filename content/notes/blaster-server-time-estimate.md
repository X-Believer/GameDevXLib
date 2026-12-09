---
title: "两位玩家晚进房十秒，为什么倒计时还能对齐？"
subtitle: "用一组往返时间拆开 Blaster 的校时公式，并找出单向延迟不对称时误差出现在哪一边。"
kind: "课程对读"
group: "Blaster · Match States"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Blaster 多人游戏 时钟同步 服务器时间 RTT HUD 单程延迟 倒计时"
status: "课程字幕与个人实现对读"
related: ["blaster-match-state-hud"]
sources: [{"label":"个人实现 · 校时 RPC","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L315-L329"},{"label":"个人实现 · 估算时钟与首次请求","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L551-L573"},{"label":"个人实现 · 服务端阶段边界","url":"https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/BlasterGameMode.cpp#L26-L58"},{"label":"个人学习仓库 · 本章完成提交","url":"https://github.com/X-Believer/EOS_Learning_Blaster/commit/408d2596e17a6e8f668cf2c6c9d3cf490f4b453c"}]
---

在多人射击课程项目 Blaster 中，主机可能已经运行了半分钟，新玩家才刚刚连进同一局。此时各台机器的世界时钟起点并不一致，如果客户端直接用同一个服务端截止时间减去各自本地时钟，两名玩家屏幕上显示的剩余秒数就会出现偏差。为了让所有客户端在两次网络同步之间也能持续刷新倒计时，系统会让客户端根据一次往返通信中的三个时间读数来估算服务器当前时刻。要手算出这份时钟偏移，关键在于先分清哪两个读数来自同一只时钟。

<span id="把一次往返写在两只钟上" aria-hidden="true"></span>

## 用两只时钟记录一次往返

假设客户端在本地时钟第 10.000 秒发出时间同步请求，并在本地第 10.120 秒收到回包；由于这两个读数均由客户端同一只时钟记录，直接相减即可得到 120 毫秒的往返时间。当服务器收到该请求时，会在回包中附上自己当时的时钟读数，假设这一刻为 50.000 秒。Blaster 在处理回包时默认上下行耗时各占一半，因此在收到回包的那一刻，客户端将服务器当前时间估算为 50.060 秒，并计算出 `50.060 − 10.120 = 39.940` 秒的本地时钟差保存下来。此后客户端本地时钟每前进一秒，它推算出的服务器当前时刻也会同步前进一秒。[个人实现 · 校时 RPC](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L315-L329)

![客户端 10.000 秒发送、10.120 秒收到回复。服务器在自己时钟的 50.000 秒收到请求。](/labs/archive-figures/blaster-server-time-estimate-zh.svg)

*上述推演使用的是教学用算例示意，横轴位置代表事件发生的先后顺序，时钟刻度仅对应各自所在行的本地数字，而 50.060 秒正是按往返两程各 60 毫秒作出的估计。*

<span id="为什么校过时还有误差" aria-hidden="true"></span>

## 校对之后为何仍会存在误差？

*下文假定两只钟的走时速率相同。算例中的 40 毫秒误差来自往返链路不对称。*

沿用前面的数值假设，若实际网络链路变成上行 20 毫秒、回程 100 毫秒且忽略服务器处理耗时，整趟往返依然是 120 毫秒。但当客户端收到回包时，服务器自收包起实际上已经前进了 100 毫秒，而按半程时间推进的算法只增加了 60 毫秒，导致估算结果比服务器真实时刻慢了 40 毫秒。虽然客户端可以通过周期性重采样来跟踪动态变化的时钟偏移，但仅凭单次往返总耗时，无法反推出上行与回程各自占用了多少毫秒。在实际运行中，对局阶段的切换完全由服务端的 `GameMode` 负责判定，客户端 `HUD` 上的时间估算只是把剩余时间呈现给玩家看。[个人实现 · 估算时钟与首次请求](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L551-L573) · [个人实现 · 服务端阶段边界](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/BlasterGameMode.cpp#L26-L58)

<span id="在-pie-里观察两个误差来源" aria-hidden="true"></span>

## 在 PIE 中观察两类误差来源

在验证这套时间对齐机制时，本站建议采用以下排查步骤：

1. 启动 PIE 并让两个客户端先后加入同一对局，在每次收到校时回包时记录本地发包时刻、本地收包时刻、服务器收包时刻以及更新后的时钟偏移。
2. 首次对比时先核对两个客户端各自的本地世界时间，再对照它们界面上显示的当前阶段剩余时间，确认本地时钟差已被抵消。
3. 第二次测试时仅调整网络延迟参数，观察估算误差是否随链路状况变化；记录数据时需留意 `HUD` 的取整规则，避免把屏幕上跳动的一整秒显示误判为网络传输误差。

如需对照课程原始推导，可查阅 Match States 第 2 节英文字幕（末条至 22:10），其中 04:20 处讨论了非对称往返问题，11:55 处完整推导了服务器当前时刻公式，19:31 处解释了周期性校时机制；参考源码固定在个人学习仓库的指定修订版本，对应章节提交记录另行单独列出。
