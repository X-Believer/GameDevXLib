---
title: "《Hi-Fi RUSH》怎样让按早了的攻击准时落下？"
subtitle: "John Johanas 从一次轻攻击讲到 Boss 转场，拆解 Tango 如何沿着音乐时间线安排玩家能够自由发起的动作。"
year: "2024"
kind: "GDC 精读"
group: "GDC 2024"
categories: ["gdc","design","engine"]
speakers: ["John Johanas"]
keywords: ["Hi-Fi RUSH","节奏动作","John Johanas","Wwise","节拍同步","关卡节奏"]
status: "全场转录精读"
sources: [{"label":"GDC Vault · 场次与讲者","url":"https://gdcvault.com/play/1034256/Developing-Hi-Fi-RUSH-Backwards"},{"label":"GDC 官方录像","url":"https://www.youtube.com/watch?v=pG4UxqRMNX0"},{"label":"公开英文机器转录","url":"https://dklassic.github.io/GDC-transcript/?v=pG4UxqRMNX0"}]
related: ["tga-2023-hi-fi-rush","gdc-2021-naughty-dog-interactive-guitar"]
---

在《Hi-Fi RUSH》里，玩家一紧张就可能在鼓点之前按下轻攻击，手里的武器却能踩着下一拍打到敌人。再观察一次连招，就会发现上一次命中的声音本身也成了下一次按键的提示。Tango Gameworks 的游戏总监 John Johanas 在 GDC 2024 讲了团队怎样做出这种反馈，以及为什么同一套思路能用来安排一整个关卡。本文对读官方录像从 00:07 开场到 1:01:53 结束的英文机器转录，包含问答。[GDC 场次](https://gdcvault.com/play/1034256/Developing-Hi-Fi-RUSH-Backwards) · [完整转录](https://dklassic.github.io/GDC-transcript/?v=pG4UxqRMNX0)

## 先钉住命中的那一拍

团队用 Wwise 提供的音乐数据取得 BPM，再生成游戏可用的节拍，Rhythm Synchro System（RSS）据此调整动作。演讲以标准用时一拍的轻攻击为例。理想情况下，玩家在一拍上按键，攻击在下一拍命中。按晚一点，启动到命中的动画缩短；按早一点，这段动画拉长。看懂这一段要同时注意两个时刻：玩家何时看见出手，以及敌人何时挨中。问答里 Johanas 解释，他想保留动作游戏的起手，挥武器需要一段能看见的准备过程。把所有按键先扣到下一拍才响应，会把音乐对齐的代价转成输入延迟。[11:55，RSS 的节拍来源](https://www.youtube.com/watch?v=pG4UxqRMNX0&t=715s) · [12:46，轻攻击的时间线](https://www.youtube.com/watch?v=pG4UxqRMNX0&t=766s) · [58:49，为什么保留起手](https://www.youtube.com/watch?v=pG4UxqRMNX0&t=3529s)

## 把连招变成玩家能听懂的提示

上一击总会按拍落下，听着命中接下一击，玩家自然就能靠近理想时机。恰好踩拍时，声音、画面和伤害还能多给一层反馈。比如冲刺在原有音效上加一声踩镲，按偏仍会照常移动。连招收尾和节奏招架则使用明确的时间提示，因为那里有一项具体的输入考验。问答里，Johanas 还提到团队在后期加入了可选的拍点辅助，这给我们一个判断标准：只靠动作和声音教节奏时，先观察缺少音乐经验的人是否能靠下一次命中找回节拍。[14:45，命中如何提示下一次输入](https://www.youtube.com/watch?v=pG4UxqRMNX0&t=885s) · [18:49，奖励如何进入评分和战斗](https://www.youtube.com/watch?v=pG4UxqRMNX0&t=1129s) · [56:16，为什么做辅助显示](https://www.youtube.com/watch?v=pG4UxqRMNX0&t=3376s)

## 用可以伸缩的动作接上固定副歌

当副歌要和战斗同时开始时，团队无法预知玩家会在第几拍碰到第一处磁吸点。演示里，三次磁吸配三拍落地和五次磁吸配一拍落地都能到达相同的音乐接缝，前一段给玩家留出了行动时间。Boss 战也要先给歌曲标出能循环的间奏和需要完整播完的歌词，再把阶段转换放进这些边界。这个方法让动作像是为歌编排的，代价是副歌位置一变，吸附点、过场和战斗节奏都可能需要重做。做灰盒时，可以先用一条八拍循环，让测试者从每个拍位各进一次转场，记录首次按键后的响应时间和落地偏差。这样能看出哪个阶段在替音乐等待，等待又是否被玩家察觉。[31:36，Boss 歌曲拆解](https://www.youtube.com/watch?v=pG4UxqRMNX0&t=1896s) · [40:42，磁吸与落地的可变长度](https://www.youtube.com/watch?v=pG4UxqRMNX0&t=2442s) · [45:29，后期改动的成本](https://www.youtube.com/watch?v=pG4UxqRMNX0&t=2729s)
