---
title: "《Screencheat》如何让玩家从另一小块屏幕读懂地图？"
subtitle: "看 Samurai Punk 如何把分屏里的色区、建筑轮廓与小地标变成连续的空间线索。"
kind: "Jam 作品分析"
group: "Global Game Jam 2014 · 墨尔本"
year: "2014"
categories: ["jams","design"]
sourceAuthors: ["Nicholas McDonnell","Samurai Punk"]
keywords: "Screencheat 墨尔本 Samurai Punk 分屏 地标 关卡可读性 PAX Australia"
status: "作者材料与获奖记录对读"
sources: [{"label":"设计师在 PlayStation.Blog 的地图说明","url":"https://blog.playstation.com/archive/2015/04/16/cheat-way-victory-ps4-bound-shooter-screencheat/"},{"label":"PAX Aus Indie Showcase 历届名单","url":"https://aus.paxsite.com/en-us/features/indie-showcase/archive.html"},{"label":"GGJ 作品沿革","url":"https://globalgamejam.org/ggj-success-stories"}]
---

《Screencheat》是一款主打本地分屏的多人射击游戏，其核心规则在于所有角色在对手的画面中都是完全隐形的。 在这样的机制下，分屏画面本身转化为了核心的定位线索，这就要求地图的色彩分区与地标设计即便被压缩进小尺寸分屏格中，依然具备清晰的辨识度。 当然，这并不意味着窥屏是获取敌人位置的唯一途径——设计师 Nicholas McDonnell 在 2015 年的 PlayStation Blog 文章中也曾提到，武器轨迹与其他视觉提示同样会暴露玩家的行踪。

<span id="分屏里的一间屋子有多少信息值得看" aria-hidden="true"></span>

## 偷窥视野里的定位信息拆分

在《Screencheat》的竞技场中，其他玩家的角色处于隐形状态，但所有人都能看见彼此屏幕区域所呈现的场景环境。设计师 Nicholas McDonnell 在阐述关卡设计时提到，地图会先利用颜色划分出不同的区域，再依靠独特的空间结构与局部地标来辅助玩家缩小定位范围。 [设计师对地图与分屏规则的说明](https://blog.playstation.com/archive/2015/04/16/cheat-way-victory-ps4-bound-shooter-screencheat/)以他举例的 Garden 地图为例，这张图拥有两座遥遥相对的宅邸，中间由一条地下通道相连 。在这样的规则下，场景美术与装饰额外承担了一项功能：哪怕别人只瞥见一小块裁剪后的画面，也要能把这一角准确拼回整张地图的对应位置 。

<span id="从在哪一片走到朝哪一边" aria-hidden="true"></span>

## 区分“在哪一片”与“朝向哪一边”

为了更直观地拆解这套空间设计方法，下文引入一个由本站构思的纸面校园灰盒设想。需要说明的是，该案例目前尚未进行实际搭建，也未经过真人测试，它既不是《Screencheat》中的实装地图，也不代表开发团队的官方实验。在这个设想中，我们假定地图包含四个风格各异的庭院，其中醒目的蓝色墙面用于提示玩家当前身处“东院”；然而，如果东院的四面围墙都排布着一模一样的窗户，玩家仅凭单张静态画面依然很难判断具体的面朝方向。此时，若在北侧加入一排造型独特的拱廊，就能提供明确的朝向锚点；反之，如果把这排拱廊复制到四面，它便会失去区分方向的功能。通过这样的对比推演，我们可以把“所在区域”、“具体位置”与“面朝方向”这三个维度的空间信息拆分开来逐一检验。

在具体的灰盒验证流程中，开发者可以从同一条行进路线上截取八张画面，将其缩放到实际四分屏运行时的显示尺寸，然后请没有参与过这张地图制作的人在平面图上标出每张图的位置并画出朝向箭头。测试分为两轮进行：第一轮保留完整色彩，第二轮则抽掉颜色信息，只保留场景轮廓。如果在测试中发现，受试者对色区的判断准确，但画出的朝向箭头却经常反向，下一轮迭代就应该优先调整各个地标之间的相对空间关系。用“究竟是哪一步读错了”来指导改图，远比一句笼统的“场景不够醒目”更容易在制作中落地。

<span id="墨尔本原型与-pax-展示" aria-hidden="true"></span>

## 从墨尔本原型到正式版本的记录边界

在溯源这款作品的公开档案时，不同时间节点的信息需要严格区分。Global Game Jam（GGJ）的记录将其列为墨尔本站点作品，而 PAX Aus 的官方档案则将其列入 2014 年 Indie Showcase 的六部入选作品之中。 [GGJ 档案](https://globalgamejam.org/ggj-success-stories) · [PAX 2014 名单](https://aus.paxsite.com/en-us/features/indie-showcase/archive.html)需要注意的是，前文引用的色彩分区与 Garden 地图细节，均出自设计师 Nicholas McDonnell 2015 年介绍 PS4 版本的文章，我们并不能据此反推最早的 Game Jam 原型就已经拥有相同的地图阵容。
