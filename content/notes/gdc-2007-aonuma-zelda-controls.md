---
title: "玩家只想换道具，镜头为什么自己转了？《黄昏公主》的 Wii 操作改版"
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

在 E3 2006 的试玩现场，有些玩家刚切到第一人称使用道具，镜头就转走了。手柄准确读出了指针位置，人却不知道自己做了什么。青沼英二回顾这次改版时，先交代了一个平常很容易被忽略的细节：玩家以第三人称探索时，本来就无须关心自己把遥控器指向哪里。切换视角的一瞬间，游戏却突然开始解释那个位置。[转录第 9 节，展会反馈](https://www.nintendoworldreport.com/feature/13093/eiji-aonumas-gdc-2007-presentation-e3-2006-lesson) · [第 10 节，切换时发生了什么](https://www.nintendoworldreport.com/feature/13094/eiji-aonumas-gdc-2007-presentation-camera-and-item-controls)

GDC Vault 将本场收为 GDC 2007 游戏设计演讲 *Reflections of Zelda*，讲者为任天堂的青沼英二。本文读完 Nintendo World Report 现场记者 Aaron Kaluszka 按英语同传整理的全部 15 节，从开场谈《风之杖》到结尾引出《幻影沙漏》预告片。青沼以日语演讲；这里按同期人工转录的章节定位，关于台上演示的描述来自讲者解说。大会另留有全场录音。[大会场次与录音](https://www.gdcvault.com/play/753/Reflections-of) · [转录与语言说明](https://www.nintendoworldreport.com/feature/13085/eiji-aonumas-gdc-2007-presentation)

<figure class="archive-photo">
  <img src="../../labs/archive-photos/aonuma-gdc-2007.webp" width="1200" height="900" loading="lazy" decoding="async" alt="青沼英二在 2007 年 GDC">
  <figcaption>青沼英二在 2007 年 GDC，本篇研读的《塞尔达传说》演讲也在该届大会举行。<br>Rich Lem (image correction by Wilfredor) · CC BY 2.0 · 按比例缩放并转为 WebP<br><a href="https://commons.wikimedia.org/wiki/File:Eiji_Aonuma.jpg">原始照片</a> · <a href="https://creativecommons.org/licenses/by/2.0/">许可条款</a></figcaption>
</figure>

## 同样是「直接操作」，先看玩家碰的是哪一个对象

《风之杖》之后，团队一条线在家用机上探索写实的林克，另一条线尝试 DS。早期 DS 原型很有说服力地证明了两件事：机器能画出这个世界，触笔能控制地图上的角色。问题出在它们分别位于两块屏幕上。玩家的目光追踪上屏的林克，手却在下屏操作他的地图符号。青沼让团队把立体场景放到下屏，此后玩家可以直接碰想交互的角色和物体，也可以画回旋镖的路径、在地图上记笔记。改变屏幕分工，使触笔所指的东西与玩家希望影响的东西对上了。[第 4 节，DS 原型的前后两版](https://www.nintendoworldreport.com/feature/13088/eiji-aonumas-gdc-2007-presentation-zelda-ds-prototype)

两块屏幕也能各有用途。讲到《幻影沙漏》的双人模式时，青沼解说了一个相反的用法：守方要同时调度三个幻影，在地图上为它们画路线，地图正适合下达这种命令。攻方搬运宝石时能看到幻影的位置，却要承受减速；放下宝石可以跑快一些，又会失去那份信息。于是“摸角色”与“画地图”都能成为直接操作，判断标准在玩家当下究竟是要让角色靠近某件东西，还是要规定几名角色接下来怎么走。[第 13 节，攻守双方对同一张地图的用法](https://www.nintendoworldreport.com/feature/13097/eiji-aonumas-gdc-2007-presentation-zelda-ds-wi-fi-multiplayer)

## 指针进入边缘，究竟表示「我指着那里」还是「请转镜头」

Wii 第一版道具视角把画面中央划成圆形区域。指针在圈内移动时，镜头停着；越过边缘，就朝该方向旋转。单独试这一项时，设计者知道自己正在用指针控制相机。真正的试玩者刚才可能一直把遥控器偏向右侧，直到选了道具才第一次需要认真对准屏幕。游戏收到的是同一个坐标，玩家此刻的意图却是开始使用道具。调小转速可以让第一次偏移不那么显眼，放大中央区域可以让部分落点不再触发；剩下的边缘位置依然有相同的歧义。[第 8 节，圆形区域与回旋镖原型](https://www.nintendoworldreport.com/feature/13092/eiji-aonumas-gdc-2007-presentation-the-first-attempt-at-wii-control) · [第 10 节，团队试过的调参](https://www.nintendoworldreport.com/feature/13094/eiji-aonumas-gdc-2007-presentation-camera-and-item-controls)

最终他们把横向转动交还给摇杆，保留指针在垂直方向的控制。指针超出可检测范围时显示文字，等它回来才响应。这区别了两种容易被报成“镜头坏了”的情况：有效指针停在画面边缘，可以继续指向目标；硬件已经失去指针，就应该反馈追踪中断。青沼仍认为，始终以第一人称游玩的游戏可以继续探索由指针转动镜头的方案。《黄昏公主》反复切换两种视角，这次调整要保护的是切换时的连续感。[第 10 节，改版与适用范围](https://www.nintendoworldreport.com/feature/13094/eiji-aonumas-gdc-2007-presentation-camera-and-item-controls)

## 选中道具和使用道具，各自需要什么手势

早期版本把道具操作分配给十字键的左、右、下。很多道具需要按住再释放；当拇指持续压住一个方向，碰到相邻方向的机会也就随之出现。团队考虑过把长按换成开关操作，又担心这样会丢掉玩家决定何时松手的手感。最后保留长按，用十字键切换要交给 B 键的道具，再由 B 执行。一次输入选择的是“接下来用谁”，另一次输入表达的是“现在开始，到我松手为止”。这项调整还占用了原先分配给其他动作的 B 键，迫使团队重新安排其余控制。Wii 成品说明书右下控制图能直接核对分工：十字键的三个方向交换道具，B 键使用当前道具，上方向仍有自己的功能。[第 10 节，道具控制](https://www.nintendoworldreport.com/feature/13094/eiji-aonumas-gdc-2007-presentation-camera-and-item-controls) · [第 11 节，按键重新安排的代价](https://www.nintendoworldreport.com/feature/13095/eiji-aonumas-gdc-2007-presentation-sword-controls) · [任天堂说明书 PDF 第 2 页，印刷页 4](https://csassets.nintendo.com/noaext/image/private/t_KA_PDF/Wii_Legend_of_Zelda_Twilight_Princess#page=2)

青沼最后说起家人的试玩。他的儿子学会在村里钓鱼、呼唤鹰，却怕遇到怪物。后来母亲拿着手柄，孩子在一旁出主意，两人一起继续冒险。这段观察只能说明这一家人的经历，也保留了测试记录很容易省略的一层：一个人愿意继续参与，不一定意味着他愿意亲自操作每一段。做交接测试时，很值得留意把手柄递出去的人后来在做什么。[第 14 节，第一次试玩](https://www.nintendoworldreport.com/feature/13098/eiji-aonumas-gdc-2007-presentation-a-personal-story) · [第 15 节，旁观者怎样参与](https://www.nintendoworldreport.com/feature/13099/eiji-aonumas-gdc-2007-presentation-a-shocking-scene-and-the-phantom-hourglass-trailer)

## 四次打开观察镜，平均误转为什么是零？

下面是本站设计的纸面实验。假设一款探索灰盒允许玩家随时打开观察镜辨认路牌。每次切换都不想转镜头，摇杆回中；指针水平位置 `x` 的范围是 −1 至 +1，垂直位置恒为零。原型 A 规定当 `|x| > 0.80` 时，每秒朝那一侧转 30°。保持姿势 0.2 秒，记录观察镜刚打开后的横向偏转。三种设置复用同样的四个起始位置，所有数字均为练习设定。

| 起始指针 x | A，阈值 0.80 | A，阈值调到 0.90 | B，横向仅由摇杆控制 |
| --- | ---: | ---: | ---: |
| −0.92 | −6° | −6° | 0° |
| +0.84 | +6° | 0° | 0° |
| +0.78 | 0° | 0° | 0° |
| +0.15 | 0° | 0° | 0° |

A 的第一次切换向左偏了 `30°/秒 × 0.2 秒 = 6°`，第二次向右偏了相同角度。四次的**有符号平均偏转为 0°，实际出现了两次误转**。取每次偏转的绝对值再平均，才得到 3°。调高阈值后，误转降为一次，平均绝对偏转 1.5°。B 在摇杆回中这个条件下四次都保持静止。B 也有代价：有意向左右转头时，玩家需要知道横向输入已经交给摇杆。

在 UE 里可以让第三人称角色走到一块路牌前，使用鼠标模拟绝对指针，按同一个键打开观察镜。每次记下切换前的归一化指针位置、进入时的镜头角度和 0.2 秒后的角度；中途不动手。再做一轮主动把视角转向旁边路牌的任务，观察玩家要花多久找到横向转动的方法。这两轮分别检查意外转动和主动转动的成本。本篇完成了表内手算与独立复算，UE 方案留作读者实验。
