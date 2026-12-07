---
title: "角色转身已经够快，为什么动作还是显得发飘？"
subtitle: "David Rosen 用《Overgrowth》解释物理移动、循环步态、落地弹簧和 IK 怎样共同表现重量。"
year: "2014"
kind: "GDC 精读"
group: "GDC 2014"
categories: ["gdc","design"]
speakers: ["David Rosen"]
keywords: ["Overgrowth","程序化动画","步态相位","落地缓冲","逆向运动学","IK"]
status: "讲义精读"
sources: [{"label":"GDC Vault · 场次与讲者","url":"https://www.gdcvault.com/play/1020583/animation-bootcamp-an-indie"},{"label":"GDC 官方 · 演讲录像","url":"https://www.youtube.com/watch?v=LNidsMesxSE"},{"label":"David Rosen · 原始讲义","url":"https://media.gdcvault.com/GDC2014/Presentations/Rosen_David_Animation_Bootcamp_An.pdf"}]
related: ["gdc-2014","gdc-2015-foddy-physics","gdc-2016-rain-world-grips"]
---

按下反方向，角色已经换了移动方向，可脚底还沿着旧方向滑了一截，躯干也像被一根杆子笔直撑着。这里至少有三个时机需要调：移动何时响应输入，脚何时承重，身体何时表现这次加速。Wolfire 的 David Rosen 在 GDC 2014 用《Overgrowth》拆解了这些职责。本文按原始讲义研读，官方录像可用来对照动画示例。[GDC 场次](https://www.gdcvault.com/play/1020583/animation-bootcamp-an-indie) · [原始讲义](https://media.gdcvault.com/GDC2014/Presentations/Rosen_David_Animation_Bootcamp_An.pdf)

## 身体先跟上速度，再把步子踩实

Rosen 从物理移动入手，讲义先展示简化的移动和碰撞，再把角色朝向转向速度方向，按加速度让身体围绕质心倾斜。这样一来，即使只用待机姿势，也能看出启动和收步的区别。步态随后再加：用跨步和双腿交错的姿势搭循环，让不同速度的循环按相位混合。若慢走的左脚刚落地，快跑的左脚却还在空中，此时提高跑步权重会让本来承重的脚被抬起来。调试时把两套步态的落脚时机标出来，比先调混合速度更容易找到原因。[讲义第 8–16 页](https://media.gdcvault.com/GDC2014/Presentations/Rosen_David_Animation_Bootcamp_An.pdf#page=8)

## 落地之后，身体还有一小段路要走

落地碰撞可以在一帧内把向下速度归零，但玩家仍需要看见膝盖压下去，再看到身体回弹。讲义先把站姿和蹲姿做线性插值，再做弹簧过渡，最后把同一套屈膝响应用到跳跃落地。美术决定姿势在哪里好看，运行时根据事件安排什么时候压缩和恢复。脚底 IK 放在动作后面补地面接触，视线和次级物理也各自修正一层。Rosen 还用布娃娃和第一人称枪械举例，分别讨论动画与模拟之间的交接、以及后坐力等能由弹簧驱动的短动作。[讲义第 17–31 页](https://media.gdcvault.com/GDC2014/Presentations/Rosen_David_Animation_Bootcamp_An.pdf#page=17) · [第 32–45 页](https://media.gdcvault.com/GDC2014/Presentations/Rosen_David_Animation_Bootcamp_An.pdf#page=32)

## 在 UE 里先录三次相同的折返

用胶囊体驱动可控的角色，做一段平地接斜坡的短跑道，移动参数全程固定。第一轮只开步态混合，第二轮加加速度倾斜，第三轮加入落脚锁定和骨盆补偿。用同一套输入录贴地侧视和游戏机位，比较三件事：输入后多少帧速度开始反向，承重脚在地面上挪了多远，脚离地后能否及时摆向新方向。如果方向已经跟手而脚仍打滑，就先查相位或锁脚释放时机。一旦为了修脚把转向输入拖慢，两个原本能各自调好的问题就会绑在一起。
