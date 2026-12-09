---
title: "从《黄昏公主》与《幻影沙漏》看任天堂的界面分工：当指针遇见摇杆"
subtitle: "读青沼英二在 GDC 2007 的回顾，对照《幻影沙漏》的触屏原型，算出一组看似平均无误的镜头偏转。"
kind: "GDC 精读"
group: "GDC 2007"
year: "2007"
categories: ["gdc", "design"]
keywords: ["青沼英二", "Eiji Aonuma", "The Legend of Zelda", "Twilight Princess", "黄昏公主", "Phantom Hourglass", "幻影沙漏", "Wii Remote", "操作设计", "模式切换", "镜头", "十字键", "触屏"]
speakers: ["Eiji Aonuma"]
status: "全场转录精读"
related: ["gdc-2014-camera-mistakes", "ue53-input-contexts", "design-blockout-playtest"]
sources:
  - label: "GDC Vault · Reflections of Zelda 正式场次及原始录音"
    url: "https://www.gdcvault.com/play/753/Reflections-of"
  - label: "Nintendo World Report · 青沼演讲现场英语同传的完整人工转录，15 节"
    url: "https://www.nintendoworldreport.com/feature/13085/eiji-aonumas-gdc-2007-presentation"
  - label: "任天堂 · Wii 版《黄昏公主》英文说明书，PDF 第 2 页右下控制图"
    url: "https://csassets.nintendo.com/noaext/image/private/t_KA_PDF/Wii_Legend_of_Zelda_Twilight_Princess#page=2"
---

在 2007 年游戏开发者大会（GDC 2007）上，塞尔达系列制作人青沼英二以日语发表了题为《Reflections of Zelda》的演讲，记录者 Aaron Kaluszka 根据现场英语同传将其整理为 15 节笔记，大会官方也留有现场录音。通读这份一手记录，最打动人的不是某项技术突破，而是开发团队在面对新硬件输入方式时，如何通过拆解任务边界来消除玩家的操作困惑。 [大会场次与录音](https://www.gdcvault.com/play/753/Reflections-of) · [转录与语言说明](https://www.nintendoworldreport.com/feature/13085/eiji-aonumas-gdc-2007-presentation)

<figure class="archive-photo">
  <img src="../../labs/archive-photos/aonuma-gdc-2007.webp" width="1200" height="900" loading="lazy" decoding="async" alt="青沼英二在 2007 年 GDC">
  <figcaption>青沼英二在 2007 年 GDC，本篇研读的《塞尔达传说》演讲也在该届大会举行。<br>Rich Lem (image correction by Wilfredor) · CC BY 2.0 · 按比例缩放并转为 WebP<br><a href="https://commons.wikimedia.org/wiki/File:Eiji_Aonuma.jpg">原始照片</a> · <a href="https://creativecommons.org/licenses/by/2.0/">许可条款</a></figcaption>
</figure>

<span id="边缘指针的歧义从指针转镜到摇杆接管横向转动" aria-hidden="true"></span>

<span id="指针进入边缘究竟表示我指着那里还是请转镜头" aria-hidden="true"></span>

## 一、指针的盲区：E3 2006 试玩后的视角拆解

故事始于 E3 2006 试玩结束后的反馈。当时开发团队在《黄昏公主》Wii 版中发现了一个棘手的视角问题：玩家在日常探索移动时，通常不需要时刻留意屏幕上的指针位置；然而，一旦玩家切换进入第一人称道具视角，镜头却会立刻接管并跟随指针当前的朝向。如果切入的瞬间指针恰好停留在转镜区域内，镜头就会毫无预警地发生偏转。 [转录第 9 节，展会反馈](https://www.nintendoworldreport.com/feature/13093/eiji-aonumas-gdc-2007-presentation-e3-2006-lesson) · [第 10 节，切换时发生了什么](https://www.nintendoworldreport.com/feature/13094/eiji-aonumas-gdc-2007-presentation-camera-and-item-controls)

在最初的原型设计中，团队在屏幕中央划定了一个圆形区域：指针停留在圈内时镜头保持静止，移出圈外则按方向转动镜头。 [第 8 节，圆形区域与回旋镖原型](https://www.nintendoworldreport.com/feature/13092/eiji-aonumas-gdc-2007-presentation-the-first-attempt-at-wii-control) 发现切换偏转的问题后，团队确实尝试过调整镜头转速和感应区域的大小，但无论怎么微调，依然无法消除视角切换瞬间带给玩家的困惑。 [第 10 节，团队试过的调参](https://www.nintendoworldreport.com/feature/13094/eiji-aonumas-gdc-2007-presentation-camera-and-item-controls)

最终，团队没有在纯指针方案上死磕，而是做了一次彻底的职责拆分：将水平方向的镜头转动交还给左手的控制摇杆，指针仅保留垂直方向的视角控制；同时，当指针移出屏幕检测范围时，系统会显示提示，必须等指针重新进入感应区才恢复响应。青沼英二在演讲中特别指出，那些全程主要停留在第一人称视角的游戏，依然可以去探索完全依靠指针转镜的方案；但《塞尔达传说》需要在第三人称探索与第一人称瞄准之间频繁切换，这种玩法节奏带来了截然不同的输入约束。 [第 10 节，改版与适用范围](https://www.nintendoworldreport.com/feature/13094/eiji-aonumas-gdc-2007-presentation-camera-and-item-controls)

<span id="直接操作的前提对象与任务决定交互方式" aria-hidden="true"></span>

<span id="同样是直接操作先看玩家碰的是哪一个对象" aria-hidden="true"></span>

## 二、触控的直觉：《幻影沙漏》的画面转移与非对称博弈

同样的“按任务分配界面”思路，也贯穿在 NDS 作品《幻影沙漏》的演变中。在早期原型阶段，游戏采用的是下屏显示地图、通过下屏操作来控制上屏林克移动的方案。但团队很快意识到这种视线割裂并不自然，于是果断将三维游戏场景直接移至下屏，让玩家能够直接点击屏幕上的角色、手绘回旋镖的飞行路径，并在地图上随时做标记。 [第 4 节，DS 原型的前后两版](https://www.nintendoworldreport.com/feature/13088/eiji-aonumas-gdc-2007-presentation-zelda-ds-prototype)

到了多人模式中，这种基于界面特性的设计进一步演化为信息与行动力的非对称博弈：防守方可以直接在地图界面上为三名幻影绘制巡逻路线；而进攻方在搬运力量宝石时，虽然能够看清幻影的位置，但移动速度会受到限制，一旦放下宝石，虽然恢复了更快的移速，却会立刻失去幻影的位置情报。 [第 13 节，攻守双方对同一张地图的用法](https://www.nintendoworldreport.com/feature/13097/eiji-aonumas-gdc-2007-presentation-zelda-ds-wi-fi-multiplayer)

把《黄昏公主》与《幻影沙漏》放在一起对读，背后其实是同一个设计主题：不同的任务有着不同的操作重心，因此各自适用不同的交互界面。强行用单一输入方式包揽所有任务，往往会顾此失彼。

<span id="键位分工与测试观察长按释放手感与交接后的参与度" aria-hidden="true"></span>

<span id="选中道具和使用道具各自需要什么手势" aria-hidden="true"></span>

## 三、按键的取舍与客厅里的观察

回到《黄昏公主》的操作细节，早期的道具栏映射在十字键的左、右、下三个方向。但在实际游玩中，玩家按下十字键蓄力再松开释放时，极易误触到相邻的方向键。团队曾权衡过是否将道具改为“按一下开启、再按一下关闭”的开关模式，但又担心这会破坏按住蓄力再松手释放的操作手感。最终的折中方案是：十字键的左、右、下仅负责将选中的道具交给 B 键，由手感更独立明确的 B 键专门负责按住与松开（十字键的上方向则另有功能）。当然，这一改动也不可避免地挤占了 B 键原本承载的功能。 [第 10 节，道具控制](https://www.nintendoworldreport.com/feature/13094/eiji-aonumas-gdc-2007-presentation-camera-and-item-controls) · [第 11 节，按键重新安排的代价](https://www.nintendoworldreport.com/feature/13095/eiji-aonumas-gdc-2007-presentation-sword-controls) · [任天堂说明书 PDF 第 2 页，印刷页 4](https://csassets.nintendo.com/noaext/image/private/t_KA_PDF/Wii_Legend_of_Zelda_Twilight_Princess#page=2)

青沼英二还在演讲中分享了一个来自自家客厅的观察：他的儿子在游戏初期的村子里学会了钓鱼和唤鹰，享受着轻松的互动，但一遇到怪物就因为害怕而不敢继续，最后由母亲接过了手柄，儿子则在一旁充当军师给出建议。这只是单个家庭的日常观察，却直观地折射出体感与交互设计在降低操作门槛、促进家庭成员共同参与上的潜力。 [第 14 节，第一次试玩](https://www.nintendoworldreport.com/feature/13098/eiji-aonumas-gdc-2007-presentation-a-personal-story) · [第 15 节，旁观者怎样参与](https://www.nintendoworldreport.com/feature/13099/eiji-aonumas-gdc-2007-presentation-a-shocking-scene-and-the-phantom-hourglass-trailer)

<span id="纸面推演与复现思路有符号均值归零背后的误转" aria-hidden="true"></span>

<span id="四次打开观察镜平均误转为什么是零" aria-hidden="true"></span>

## 四、本站纸面推演：当切入瞬间撞上转镜阈值

为了直观理解《黄昏公主》最初“圆形感应区”为何会导致切入瞬间偏转，本站做了一组独立的纸面参数推演（注：以下均为本站设定的简化模型参数，并非 Wii 实机的真实硬件数值）。

在这个纸面模型中，我们将水平指针范围 `x` 设定为 `±1`，假设垂直方向固定为零、摇杆完全回中，且玩家在切入第一人称观察镜的瞬间并无主动转向的意图。设定仅当 `|x|` 严格大于阈值时，镜头才按对应方向以每秒 30 度的速度转动，并持续 0.2 秒（即单次误转 6 度）。

现在，我们模拟四次毫无转向意图的切入操作，切入瞬间的指针位置 `x` 分别为 `−0.92`、`+0.84`、`+0.78` 和 `+0.15`：

| 起始指针 x | A，阈值 0.80 | A，阈值调到 0.90 | B，横向仅由摇杆控制 |
| --- | ---: | ---: | ---: |
| −0.92 | −6° | −6° | 0° |
| +0.84 | +6° | 0° | 0° |
| +0.78 | 0° | 0° | 0° |
| +0.15 | 0° | 0° | 0° |

*表中绝对偏转以玩家想保持的 0° 为参照，计算四次偏转绝对值的平均。*

当阈值设为 0.80 时： `−0.92` 与 `+0.84` 越界，四次的角度变化分别为 `−6` 度、`+6` 度、`0` 度、`0` 度。虽然正负抵消后带符号均值为 `0` 度，但实际上发生了两次意外偏转，平均绝对偏转角达到 3 度。

当阈值提高到 0.90 时： 仅有 `−0.92` 越界，误转次数降为一次，平均绝对偏转角降至 1.5 度，但偏转依然存在。

当横向转镜完全交还摇杆时： 由于摇杆处于回中状态，这四次切入的横向角度变化全部为 `0` 度；代价则是玩家在需要主动转镜时，必须明确知道改用摇杆操作。

上述数据均已通过手算与复算验证。如果未来要在虚幻引擎（UE）中搭建一个验证原型，我们的设想是：让角色在第三人称下走到路牌前，用鼠标模拟绝对指针位置并开启观察镜，记录切换前的 `x` 值、进入瞬间的角度以及 0.2 秒后的角度，随后再测试玩家主动转向时的衔接表现。
