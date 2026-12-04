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

Blaster 的主机已经运行了半分钟，新玩家才刚刚连进同一局。两台机器各自从自己的世界时钟读数，如果直接减同一个服务端截止时间，屏幕上的秒数就会对不上。客户端估算服务器当前读数，在下一次同步前仍能刷新倒计时。对照一次往返里哪两个时间用同一只钟记录，就能手算这份估计。

## 把一次往返写在两只钟上

假设客户端在自己的第 10.000 秒发出请求，第 10.120 秒收到回包。两次读数都来自客户端，可以相减得出 120 毫秒的往返时间。服务器附上收到请求时的时间戳，假设为 50.000 秒。Blaster 将往返时间平分，于是在收到回包的那一刻估计服务器时间为 50.060 秒。它保存的时钟差为 50.060 − 10.120，即 39.940 秒。此后客户端本地时钟再前进一秒，服务器估计值也前进一秒。[个人实现 · 校时 RPC](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L315-L329)

![客户端 10.000 秒发送、10.120 秒收到回复。服务器在自己时钟的 50.000 秒收到请求。](/labs/archive-figures/blaster-server-time-estimate-zh.svg)

*本站算例示意。横轴位置表示事件先后，时钟刻度只用于各自行内的数字。50.060 秒是按两程各 60 毫秒作出的估计。*

## 为什么校过时还有误差？

继续用上例，改成上行 20 毫秒、回程 100 毫秒，忽略处理耗时。往返仍是 120 毫秒，但客户端收到回包时，服务器已经从收包时刻前进了 100 毫秒。按半程时间估计只前进 60 毫秒，比真实值慢 40 毫秒。周期性重采样能纠正变化的偏移，却无法从一个往返总数还原两段各自耗时。阶段切换由服务端 GameMode 判定，HUD 上的估算只负责把时间讲给玩家看。[个人实现 · 估算时钟与首次请求](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L551-L573) · [个人实现 · 服务端阶段边界](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/BlasterGameMode.cpp#L26-L58)

## 在 PIE 里观察两个误差来源

可用两个客户端先后加入同一局。在每次校时回包时记录本地收发时刻、服务器收包时刻和更新后的偏移。第一次先比较两个客户端的本地时间，再比较它们显示的阶段剩余时间。第二次只改变网络延迟，观察误差是否随着链路变化；比较时记下 HUD 的取整，避免把屏幕上跳动的一整秒当作网络误差。这是一组建议的验证步骤，上面的时间是教学用算例。

阅读定位为 Match States 第 2 节英文字幕，末条至 22:10。04:20 讨论非对称往返，11:55 推导服务器当前时刻，19:31 解释周期校时。源码链接固定在个人学习仓库的版本，本章提交另列。

