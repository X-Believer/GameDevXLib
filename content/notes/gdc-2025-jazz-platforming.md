---
title: "同一座平台，玩家能用几种方式抵达？"
subtitle: "《Penny’s Big Breakaway》的空中摆荡、交叠路线与四分之一圆弧坡，怎样让速度留下后果，也让失手的玩家接着玩。"
kind: "GDC 精读"
group: "GDC 2025"
year: "2025"
categories: ["gdc","design"]
keywords: ["Jazz Platforming","Penny's Big Breakaway","Esteban Fajardo","Evening Star","游戏手感","动量","惯性","关卡设计","平台跳跃","固定镜头","速通","即兴"]
speakers: ["Esteban Fajardo"]
status: "作者讲稿精读"
sources: [{"label":"GDC 官方讲稿与幻灯（86 页）","url":"https://media.gdcvault.com/gdc2025/Slides/EstebanFajardo_JazzPlatformingInPennysBigBreakaway.pdf"},{"label":"GDC Vault 场次与录像","url":"https://gdcvault.com/play/1035507/Jazz-Platforming-in-Penny-s"},{"label":"讲者作品集与教学关设计实例","url":"https://estebanfajardo.com/portfolio/"},{"label":"Epic 的 Actor Get Velocity 文档","url":"https://dev.epicgames.com/documentation/unreal-engine/BlueprintAPI/Transformation/GetVelocity"}]
related: ["gdc-2025","gdc-2014-camera-mistakes","gdc-2008-portal"]
---

《Penny’s Big Breakaway》是 Evening Star 的 3D 平台游戏。玩家操纵 Penny 穿过有高差的关卡，用悠悠球摆荡、弹起或加速。角色带着上一段积累的动量进入下一段，这正是下文两位速通者能在同一个转角走出不同路线的前提。 [Fajardo 的讲稿，第 3–6 页](https://media.gdcvault.com/gdc2025/Slides/EstebanFajardo_JazzPlatformingInPennysBigBreakaway.pdf#page=3)

同一个转角，两名速通玩家走出了两种解法。一人踩悠悠球弹起，接冲刺爬墙，另一人先摆到高处，再骑上悠悠球蓄速。单看这个片段，讲者判断不出谁最终用时更短。如果你负责设计这面墙，是否会把其中一种做法当成漏洞修掉？要回答它，得先想清楚玩家在练什么。[讲稿第 50–52 页](https://media.gdcvault.com/gdc2025/Slides/EstebanFajardo_JazzPlatformingInPennysBigBreakaway.pdf#page=50)

**阅读依据**　Esteban Fajardo 是这款游戏的设计师，参与制作了空中摆荡的早期原型。本文通读了 GDC 2025 的 86 页大会 PDF，从开场备注读到致谢，页码按 PDF 页序计。演示中的操作以讲者备注和图中路线为依据。下面的 UE 灰盒实验由本站设计。[GDC Vault 场次](https://gdcvault.com/play/1035507/Jazz-Platforming-in-Penny-s) · [作者作品集](https://estebanfajardo.com/portfolio/)

团队在立项时给自己出了一道限制题。假如镜头由设计师掌管，战斗与收集都让开，移动本身能不能撑起一关？讲者借爵士乐说明这三层工作。物理规则限定角色能怎样运动，动作组合交给玩家选择，关卡负责给这些选择一个能被看懂的结构。玩家可以自行决定怎么抵达，设计师仍然要知道新手下一眼会看向哪里。[创作命题与结构，第 9–18 页](https://media.gdcvault.com/gdc2025/Slides/EstebanFajardo_JazzPlatformingInPennysBigBreakaway.pdf#page=9)

## 一次失误，为什么会在下一跳才显现

在强调惯性的平台游戏里，玩家碰墙损失的速度会带进下一段。两个角色从同一点起跳，走得顺的那个还能越过沟，刚刚磕绊的那个却会掉下去。这个设计让上一段的操作留下价值，也拉开了犯错和看到结果的距离。设计师如果只看死亡热图，会看到一条致命的沟，漏掉几米外真正让玩家失速的墙。[讲稿第 21–36 页](https://media.gdcvault.com/gdc2025/Slides/EstebanFajardo_JazzPlatformingInPennysBigBreakaway.pdf#page=21)

回看一次失败，我会把录像停在起跳前，先问玩家预期落到哪里，再检查起跳点、速度和朝向。如果几次失败都集中在低速进入，优先尝试让玩家在助跑段感知速度变化，或者给慢速玩家一个落脚点。直接缩短沟宽也许能提高通过率，却可能把熟练玩家精心保住的速度一起变得无关紧要。

## 一个动作，到哪一步还留着选择

Penny 把悠悠球悬在空中，按住按钮摆荡，松手时沿当时的方向飞出。向前摆和向上挑取决于松手时机，能飞多远又取决于进入摆荡时的速度。玩家可以故意多下落一会儿再出手，用下方的安全余量换一次更远的抛射。设计一个固定距离的空中冲刺也能跨沟，却不会提出同一道操作题。[讲稿第 39–47 页](https://media.gdcvault.com/gdc2025/Slides/EstebanFajardo_JazzPlatformingInPennysBigBreakaway.pdf#page=39)

可以用一个空房间检验动作系统。拿掉敌人、道具和计分，给玩家一低一高两个落点，看他们能否改变同一个动作的结果，并在第二次尝试时有意重现。讲者从空地上可以反复衔接动作的乐趣讲到连击计分。原型若在空地上已经有值得练的东西，记分板才有具体技巧可奖励。[讲稿第 48–53 页](https://media.gdcvault.com/gdc2025/Slides/EstebanFajardo_JazzPlatformingInPennysBigBreakaway.pdf#page=48)

## 让三条路共享一小段空间

第 57 页画出了一个不到十秒的转角。沿墙走、借杆上高处再乘升降台，是很容易看明白的通路。熟练玩家可以切过缺口，利用坡面速度跳过升降台。角落的墙面还藏着另一条上行路线。三条路汇向同一出口，玩家经过这里时既能完成眼前的动作，又有机会看见下次想试的地方。[三条路线的同屏标记，第 57 页](https://media.gdcvault.com/gdc2025/Slides/EstebanFajardo_JazzPlatformingInPennysBigBreakaway.pdf#page=57)

团队替玩家控制镜头，就得承担交叉路线的取景成本。讲者展示的一小段布局就用了五条镜头轨道和约十二个触发器。验收时除了按主路正向跑，还要试从捷径提前进入、从高层跌回低层。在作者作品集展示的教学关里，角色骑上墙时，镜头转向便于判断间距的侧面。动作完成后才拉远，让玩家看见自己插到了长队前面。[讲稿第 59–66 页](https://media.gdcvault.com/gdc2025/Slides/EstebanFajardo_JazzPlatformingInPennysBigBreakaway.pdf#page=59) · [作者的教学关实例](https://estebanfajardo.com/portfolio/)

## 让速度在这里结账

四分之一圆弧坡把向前的运动导向上方，重力让竖直速度在最高点降到零。**速度归零的瞬间可以相似，高度仍能不同。** 第 71 页的图上，快线路径能碰到上方平台，慢线路径仍可落回下层。坡面因此能同时做两件事。高速玩家得以兑现在上一段保住的速度，落回下层的玩家则能从可控的位置开始下一段。排查灰盒时，我会分别画出两条路径的最高点和下一次落地位置。单看一个“当前速度”读数会把两者混在一起。[为什么要收拢速度差，第 67–70 页](https://media.gdcvault.com/gdc2025/Slides/EstebanFajardo_JazzPlatformingInPennysBigBreakaway.pdf#page=67) · [上层奖励路线图，第 71 页](https://media.gdcvault.com/gdc2025/Slides/EstebanFajardo_JazzPlatformingInPennysBigBreakaway.pdf#page=71)

## 玩家看得出这里值得练吗

团队看到过试玩者步行通过关卡，几乎没有尝试衔接动作。展示高手玩法后，有人开始主动实验。团队上线前发布了高水平片段。讲者回顾时还提出，让游戏内 NPC 示范，或让玩家和他人的路线残影竞速。这两项是他希望尝试的改进。用这一点复盘自己的项目，可以把“玩家能完成”与“玩家发现自己还能做什么”列成两个独立的试玩问题。[讲稿第 75–86 页](https://media.gdcvault.com/gdc2025/Slides/EstebanFajardo_JazzPlatformingInPennysBigBreakaway.pdf#page=75)

## 在 UE 灰盒里，先改镜头、坡度还是示范？

1. **搭一个能回到主路的捷径。** 在第三人称灰盒放置弯坡、低层出口、上层平台和可从上层落回的区域。低速玩家能沿低层走到终点，高速玩家可以用保留下来的动量抵达上层。记录测试角色的移动组件设置，使每轮能从同样的速度条件开始。如果弯坡使用脚本定向发射，把进入速度传给发射计算，分别验证不同进入速度能产生不同高度。
2. **先验运动，再验取景。** 在坡前、坡口和两层落点各放一个触发区，记录尝试编号、位置、速度向量和时间。Actor 使用物理根组件或关联的移动组件时，蓝图 `Get Velocity` 能给出 cm/s 单位的速度。把入坡的水平速度和腾空最高点分开记。各跑十次低速和高速路线，再测试从上层跌回低层时，玩家在落地前能否看见下一处可走的平台。[Epic 的 Get Velocity 文档](https://dev.epicgames.com/documentation/unreal-engine/BlueprintAPI/Transformation/GetVelocity)
3. **单独验证“看懂”。** 让首次试玩者自己跑一轮，再向另一组首次试玩者展示一遍走上层的残影，保持坡面、移动参数与计分完全相同。比较两组首次主动尝试捷径的位置、尝试人数，以及失手后能继续走低层的人数。样本少时保留个人录像和口述。看见了却总差一点高度，应回查速度曲线。根本没发现上层，则回查示范和取景。这样每项修改都有对应的观察依据。
