---
title: "为什么《最后生还者 第二部》要让玩家自己拨弦？"
subtitle: "Grant Hoechst 和 Mark Burroughs 解释，怎样用触控板和和弦轮盘把演奏的控制权交给玩家。"
year: "2021"
kind: "GDC 精读"
group: "GDC 2021"
categories: ["gdc","design"]
speakers: ["Grant Hoechst","Mark Burroughs"]
keywords: ["最后生还者","Naughty Dog","交互吉他","音频交互","触控板","和弦轮盘","自由演奏"]
status: "讲义精读"
sources: [{"label":"GDC Vault · 场次与讲者","url":"https://gdcvault.com/play/1027141/-Swiping-on-the-Six"},{"label":"GDC 官方 · 演讲录像","url":"https://www.youtube.com/watch?v=bEjUIHEeKQU"},{"label":"Naughty Dog · 原始讲义","url":"https://media.gdcvault.com/GDC%2B2021/33134_Guitar%2BGDC%2BTalk.pdf#page=1"}]
related: ["tga-2020-the-last-of-us-part-ii","gdc-2017-menzel-level-pacing"]
---

艾莉拿起吉他，手指扫过手柄触控板时，琴弦依次响起。手指慢一点，音符就分得更开，也可以只弹其中一根弦。玩家希望听见自己的手势，而剧情需要这段演奏听起来仍像艾莉在弹琴。顽皮狗的 Grant Hoechst 和 Mark Burroughs 在 GDC 2021 讲了团队怎样把这两个要求变成能试玩的原型。本文依据官方讲义与原型案例，现场演示可看官方录像。[GDC 场次](https://gdcvault.com/play/1027141/-Swiping-on-the-Six) · [官方讲义](https://media.gdcvault.com/GDC%2B2021/33134_Guitar%2BGDC%2BTalk.pdf#page=1)

## 先把一次扫弦拆成好几个发声时刻

触控板给了团队一个不用解释太多的动作。把表面划成六个拨弦区域，手指经过哪一根弦，就在那一刻触发当前和弦对应的音，直接轻触也能挑出一个音符。要是一次扫动永远触发同一条预录和弦，输入剩下的意义就是“现在播放”。逐弦触发则能保留进弦位置、方向和节奏，熟练的玩家可以用它做分解和弦，新玩家随手一扫也会得到成形的声音。[讲义第 19 页附近](https://media.gdcvault.com/GDC%2B2021/33134_Guitar%2BGDC%2BTalk.pdf#page=19)

## 给剧情留住和弦顺序，也给玩家留出停顿

以歌曲做原型时，团队保留和弦进行的先后，把速度交给表演者。这样玩家能在一个音上多停一会，下一段旋律仍有可以跟上的位置。后来，自由演奏需要覆盖更多歌曲。原型用可循环切换的五组轮盘、每组六个和弦，提供所有大小三和弦，同时把换组限制在最多两次按键；七和弦等选择被舍去。这个取舍把两类难度放在了不同位置：初上手的人可以凭当前轮盘选音，懂音乐的人还可以跨组寻找替代走向。[官方讲义与最终原型](https://media.gdcvault.com/GDC%2B2021/33134_Guitar%2BGDC%2BTalk.pdf#page=1)

## 先实现拨弦，再加整段歌曲

做一个六条触控区域的测试面板，先用两组和弦，每根弦配独立采样。记录触点前后坐标，把相邻事件之间跨过的弦按顺序补齐，再记录从手指越弦到发声的时间。让一个人只试扫弦，另一个人尝试慢速分解和弦，然后比较各自以为哪根弦应该发声。快扫漏音，应先检查触控采样是否跨越了多个区域。换和弦才发生错音，就去查手势和和弦状态的交接，并决定换和弦之前响起的音是否应该自然衰减。
