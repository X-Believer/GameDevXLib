---
title: "把输入对齐留给挥砍过程：《Hi-Fi RUSH》节奏动作系统的工程拆解"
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

在传统动作游戏里，按下攻击键意味着立刻出招；可一旦把系统绑上节拍器，最直接的“卡拍判定”反而会让手感发粘——要么错拍直接吃瘪，要么输入被死死扣住，等下一个拍点才肯抬手。Tango Gameworks 游戏总监 John Johanas 在 GDC 2024 的分享中，拆解了《Hi-Fi RUSH》如何用一套可伸缩的时间编排化解这个矛盾。 [GDC 场次](https://gdcvault.com/play/1034256/Developing-Hi-Fi-RUSH-Backwards)这篇档案整理自官方录像 00:07 至 1:01:53 的英文机器转录（含问答环节），记录了团队在动作响应、音效引导与关卡音乐接缝上的具体取舍。 [完整转录](https://dklassic.github.io/GDC-transcript/?v=pG4UxqRMNX0)

<span id="先钉住命中的那一拍" aria-hidden="true"></span>

## 在起手阶段消化输入偏差

整套机制的底层时间轴由音频引擎 Wwise 驱动，系统读取曲目的 BPM 建立节拍基准，再交给 Rhythm Synchro System（RSS）动态校准角色动作。 [11:55，RSS 的节拍来源](https://www.youtube.com/watch?v=pG4UxqRMNX0&t=715s)演讲中以一拍时长的轻攻击为例展示了这套逻辑：常规情况下，玩家按下按键后，攻击会在下一拍命中目标；如果按键时机偏早，系统便拉长挥武器前的起手动作，按键偏晚则相应缩短起手，以此把不规则的输入时机吸收进固定的节拍落点。 [12:46，轻攻击的时间线](https://www.youtube.com/watch?v=pG4UxqRMNX0&t=766s)

这样做的前提是把“玩家看见角色开始出手”和“敌人实际挨中”拆成两个独立时刻。Johanas 在问答环节解释，动作游戏必须保留挥武器的准备过程；如果为了追求拍点整齐，把玩家输入硬生生扣到下一个拍点才允许角色启动，操作等待感就会立刻暴露出来。 [58:49，为什么保留起手](https://www.youtube.com/watch?v=pG4UxqRMNX0&t=3529s)通过让起手动画承担时间伸缩，角色在按下按键的瞬间就能给出可见响应，同时把最终的打击判定稳稳送进节拍里。

<span id="把连招变成玩家能听懂的提示" aria-hidden="true"></span>

## 靠反馈分层引导而非惩罚错拍

有了动作层面的宽容度，系统还需要帮玩家在战斗中自然靠近理想节奏，而不是把每一拍都变成严苛的音游考场。团队的做法是让上一次攻击的命中音效充当节拍提示，用清脆的听觉回响提示下一次按键的时机。 [14:45，命中如何提示下一次输入](https://www.youtube.com/watch?v=pG4UxqRMNX0&t=885s)

当玩家确实踩准拍点时，系统会叠加额外的声画表现与伤害奖励，例如在拍点上冲刺会触发额外的踩镲声；即便按偏了，角色也依然照常移动，不会出现动作卡死或判定失效。只有在连招收尾和节奏招架这类明确考验特定输入窗口的节点，游戏才会给出清晰的时机提示，提醒玩家集中注意力。 [18:49，奖励如何进入评分和战斗](https://www.youtube.com/watch?v=pG4UxqRMNX0&t=1129s)此外，团队在开发后期还加入了可选的拍点辅助功能；对开发者的实践而言，不妨找缺少音乐经验的测试者，观察他们能否单纯听着下一次命中的声音自己找回拍点。 [56:16，为什么做辅助显示](https://www.youtube.com/watch?v=pG4UxqRMNX0&t=3376s)

<span id="用可以伸缩的动作接上固定副歌" aria-hidden="true"></span>

## 用可变序列与循环边界拼接关卡和 Boss 战

节奏同步的难题在进入关卡转场和 Boss 战后会成倍放大，因为音乐结构本身带有强约束。在构建 Boss 战时，团队会先梳理整首配乐，标出可以无限循环的间奏段，以及必须完整播放完毕的歌词段落，再把战斗的阶段转换卡在这些合理的音乐边界上。 [31:36，Boss 歌曲拆解](https://www.youtube.com/watch?v=pG4UxqRMNX0&t=1896s)

而在一次使用磁吸移动的关卡转场中，设计者原本希望背景音乐的副歌恰好在玩家落地、战斗爆发的那一刻响起，但玩家抵达第一个磁吸点的拍位根本无法固定。为了对齐同一个音乐接缝，团队利用了两组不同的动作组合来消化进入节拍的时间差：一种是三次磁吸配合三拍落地，另一种是五次磁吸配合一拍落地（现有的材料无法据此推断哪种组合里的玩家更从容）[40:42，磁吸与落地的可变长度](https://www.youtube.com/watch?v=pG4UxqRMNX0&t=2442s)。这也解释了为什么音乐排期在节奏动作项目里牵一发动全身——如果后期突然挪动副歌位置，原本卡好拍数的磁吸点、过场动画乃至整段战斗节奏都可能推倒重来。 [45:29，后期改动的成本](https://www.youtube.com/watch?v=pG4UxqRMNX0&t=2729s)

针对这类节拍对齐设计，本站建议在原型期搭建一个八拍循环的灰盒关卡进行验证：让测试者从循环中的不同拍位分别触发同一次机制，记录从首次输入到画面出现可见响应的延迟，以及最终落地的拍点偏差，测试后再直接询问玩家在等待动画自动对齐的过程中是否察觉到了明显的停顿感。
