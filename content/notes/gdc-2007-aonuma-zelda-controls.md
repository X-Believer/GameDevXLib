---
title: "玩家只想用道具，镜头为什么自己转了？《黄昏公主》的 Wii 操作改版"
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

E3 2006 试玩现场出现过这样一幕：部分玩家刚切到第一人称使用道具，视角就朝一侧偏转。Wii 遥控器的指针坐标本身被正确读取，玩家却一时没弄清自己触发了什么。青沼英二回顾这段调整时点出一个常被忽略的前提：在第三人称探索状态下，玩家原本不必在意遥控器正指着哪里；一旦切入第一人称道具视角，同一组指针坐标却突然被赋予了新的解释规则 [转录第 9 节，展会反馈](https://www.nintendoworldreport.com/feature/13093/eiji-aonumas-gdc-2007-presentation-e3-2006-lesson)。 [第 10 节，切换时发生了什么](https://www.nintendoworldreport.com/feature/13094/eiji-aonumas-gdc-2007-presentation-camera-and-item-controls)

本文基于 GDC 2007 青沼英二所作演讲 *Reflections of Zelda*（GDC Vault 收录）的资料整理，对照 Nintendo World Report 记者 Aaron Kaluszka 按现场英语同传记录的全部 15 个章节，范围涵盖从《风之杖》到《幻影沙漏》预告片。青沼本人以日语发言，文中涉及的舞台演示描述来自同传转录记录，大会亦另存有全场录音 [大会场次与录音](https://www.gdcvault.com/play/753/Reflections-of)。 [转录与语言说明](https://www.nintendoworldreport.com/feature/13085/eiji-aonumas-gdc-2007-presentation)

<figure class="archive-photo">
  <img src="../../labs/archive-photos/aonuma-gdc-2007.webp" width="1200" height="900" loading="lazy" decoding="async" alt="青沼英二在 2007 年 GDC">
  <figcaption>青沼英二在 2007 年 GDC，本篇研读的《塞尔达传说》演讲也在该届大会举行。<br>Rich Lem (image correction by Wilfredor) · CC BY 2.0 · 按比例缩放并转为 WebP<br><a href="https://commons.wikimedia.org/wiki/File:Eiji_Aonuma.jpg">原始照片</a> · <a href="https://creativecommons.org/licenses/by/2.0/">许可条款</a></figcaption>
</figure>

<span id="同样是直接操作先看玩家碰的是哪一个对象" aria-hidden="true"></span>
## 直接操作的前提：对象与任务决定交互方式

《风之杖》之后，开发组兵分两路，一边在家用机探索写实风格的林克，一边在 DS 上做原型测试。早期 DS 原型已经验证了硬件能渲染世界，触笔也能在地图上控制角色移动，但两项能力落在不同屏幕上：视线追着上屏的林克，手指却在下屏操控他的地图符号。团队随后把三维场景移至下屏，让玩家直接点击想互动的对象或角色、绘制回旋镖轨迹并在地图上做标记，触笔落点终于与玩家当下的操作意图对齐。 [第 4 节，DS 原型的前后两版](https://www.nintendoworldreport.com/feature/13088/eiji-aonumas-gdc-2007-presentation-zelda-ds-prototype)

屏幕分工并非只有一种解法。谈到《幻影沙漏》双人模式时，青沼说明了另一种直接操作：守方需要在地图上同时为三名幻影规划路线，地图界面恰好适合下达批量路径指令；攻方带着宝石时能看见幻影位置但移速受限，放下宝石能跑得更快却会失去这份信息。无论是点触角色还是在地图上画线，关键都在于操作对象是否契合玩家此刻要完成的任务。 [第 13 节，攻守双方对同一张地图的用法](https://www.nintendoworldreport.com/feature/13097/eiji-aonumas-gdc-2007-presentation-zelda-ds-wi-fi-multiplayer)

<span id="指针进入边缘究竟表示我指着那里还是请转镜头" aria-hidden="true"></span>
## 边缘指针的歧义：从指针转镜到摇杆接管横向转动

Wii 早期道具视角在屏幕中央划出圆形区域，指针在圈内移动时镜头保持静止，一旦越出边界便向对应方向旋转。开发者单独验证相机逻辑时心里清楚自己在用指针转向，但现场试玩者从探索切过来时，遥控器可能早已偏向右侧，进入道具视角后却只是想瞄准。同样的坐标输入，在不同状态下承载着完全不同的意图。 [第 8 节，圆形区域与回旋镖原型](https://www.nintendoworldreport.com/feature/13092/eiji-aonumas-gdc-2007-presentation-the-first-attempt-at-wii-control)

> 调小转速可以让第一次偏移不那么显眼，放大中央区域可以让部分落点不再触发；剩下的边缘位置依然有相同的歧义。 [第 10 节，团队试过的调参](https://www.nintendoworldreport.com/feature/13094/eiji-aonumas-gdc-2007-presentation-camera-and-item-controls)

后续方案将镜头水平旋转交还给摇杆，指针则保留垂直方向控制；当指针超出可检测范围时显示提示文字，待重新回到可追踪区域后再恢复响应。这样一来，指针停在边缘继续瞄准目标，与硬件丢失指针导致追踪中断，就有了可区分的反馈。青沼也提到，全程第一人称的游戏仍可探索指针控制镜头转动的路线，而《黄昏公主》需要在频繁切换视角的过程中守住操作连贯性。 [第 10 节，改版与适用范围](https://www.nintendoworldreport.com/feature/13094/eiji-aonumas-gdc-2007-presentation-camera-and-item-controls)

<span id="选中道具和使用道具各自需要什么手势" aria-hidden="true"></span>
## 键位分工与测试观察：长按释放手感与交接后的参与度

早期版本把道具操作放在十字键的左、右、下方向，不少道具需要按住再松开，拇指持续施压时容易误触相邻方向。团队权衡过将长按改为开关切换，但担心会削弱玩家掌控松手时机的手感，最终改为用十字键三个方向切换分配给 B 键的道具，再由 B 键负责使用与松手。这项改动挤占了 B 键原本承担的其他动作，促使团队调整其余按键映射；最终 Wii 说明书右下控制图也印证了这一分工：十字键三向换道具、B 键用道具，上方向保留独立功能 [第 10 节，道具控制](https://www.nintendoworldreport.com/feature/13094/eiji-aonumas-gdc-2007-presentation-camera-and-item-controls) [第 11 节，按键重新安排的代价](https://www.nintendoworldreport.com/feature/13095/eiji-aonumas-gdc-2007-presentation-sword-controls)。 [任天堂说明书 PDF 第 2 页，印刷页 4](https://csassets.nintendo.com/noaext/image/private/t_KA_PDF/Wii_Legend_of_Zelda_Twilight_Princess#page=2)

演讲尾声青沼还分享了家人的试玩情况：他的儿子学会在村里钓鱼、呼唤鹰，却害怕遭遇怪物；后来母亲接过手柄，孩子在旁出主意，两人一起推进流程。这只是单一家庭的观察，不能推及所有玩家，但它提醒我们在交接测试中关注把手柄交出去之后发生了什么——不再亲自握持控制器的人，依然可能深度参与体验 [第 14 节，第一次试玩](https://www.nintendoworldreport.com/feature/13098/eiji-aonumas-gdc-2007-presentation-a-personal-story)。 [第 15 节，旁观者怎样参与](https://www.nintendoworldreport.com/feature/13099/eiji-aonumas-gdc-2007-presentation-a-shocking-scene-and-the-phantom-hourglass-trailer)

<span id="四次打开观察镜平均误转为什么是零" aria-hidden="true"></span>
## 纸面推演与复现思路：有符号均值归零背后的误转

为了把这类边缘触发现象拆解清楚，我们设计了一组纸面推演。假设一款探索灰盒允许玩家随时打开观察镜查看路牌，每次切换都不想转动镜头且摇杆回中，指针水平坐标 `x` 取值范围为 −1 到 +1，垂直坐标固定为零。原型 A 设定当 `|x| > 0.80` 时以每秒 30° 向对应方向转动，保持姿态 0.2 秒后记录观察镜刚开启时的横向偏转；下方表格对同一组四个起始位置对比了阈值 `0.80`、`0.90` 以及仅由摇杆控制横向转动的方案 B，表中数值均为练习设定。

| 起始指针 x | A，阈值 0.80 | A，阈值调到 0.90 | B，横向仅由摇杆控制 |
| --- | ---: | ---: | ---: |
| −0.92 | −6° | −6° | 0° |
| +0.84 | +6° | 0° | 0° |
| +0.78 | 0° | 0° | 0° |
| +0.15 | 0° | 0° | 0° |

按原型 A 在阈值 `0.80` 下的设定，前两次切换分别产生 `30°/秒 × 0.2 秒 = 6°` 的反向偏转，四次结果的有符号均值为 `0°`，却发生了两次非预期转动，取绝对值平均后为 `3°`；把阈值提高到 `0.90` 后，非预期转动减为一次，平均绝对偏转为 `1.5°`。方案 B 在摇杆回中条件下四次均无横向偏转，但代价是玩家若想主动横向转动镜头，需要明确知道横向输入已交由摇杆负责。

若要在 Unreal 中做进一步验证，可让第三人称角色走到路牌前，用鼠标模拟绝对指针坐标并按键打开观察镜，记录切换前的归一化指针位置、刚进入时的镜头角度以及 0.2 秒后的角度（期间不额外输入）；随后再安排寻找横向转向方式的任务，分别观察意外转动与主动转向的操作成本。本文已完成表内算式的手算与独立复算，Unreal 实验方案供读者自行搭建测试。
