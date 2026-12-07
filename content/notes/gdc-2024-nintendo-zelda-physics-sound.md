---
title: "一扇门被木板卡住之后，《王国之泪》怎样让世界继续运转？"
subtitle: "从神庙闸门、桨轮船到绕过洞穴拐角的声音，任天堂解释物理与声音如何共享同一套能应付意外组合的世界规则。"
year: "2024"
kind: "GDC 精读"
group: "GDC 2024"
categories: ["gdc","design","engine"]
speakers: ["Takuhiro Dohta","Takahiro Takayama","Junya Osada"]
keywords: ["王国之泪","Tears of the Kingdom","究极手","组合玩法","刚体约束","水体阻力","音频遮挡","体素寻路","混响"]
status: "全场转录精读"
sources: [{"label":"GDC Vault · 场次与讲者","url":"https://www.gdcvault.com/play/1034667/Tunes-of-the-Kingdom-Evolving"},{"label":"GDC 官方 · 演讲录像","url":"https://www.youtube.com/watch?v=N-dPDsLTrTE"},{"label":"公开英文机器转录","url":"https://dklassic.github.io/GDC-transcript/?v=N-dPDsLTrTE"}]
related: ["tga-2023-zelda-tears-of-the-kingdom","gdc-2015-foddy-physics","gdc-2024"]
---

在《塞尔达传说 王国之泪》的一座神庙里，玩家本可调整冰块的尺寸，让它压住开关，再穿过升起的闸门。任天堂给闸门换了一种实现后，玩家还可以在它下面塞东西，把门直接撑开。技术总监 Takuhiro Dohta、物理负责人 Takahiro Takayama 和声音负责人 Junya Osada 在 GDC 2024 讲了这个改动，以及一辆从未录过整车音效的车为什么也能发出合理的声响。本文对读 GDC 场次记录与官方 YouTube 录像对应的完整公开英文机器转录，覆盖从 00:07 开场到 1:02:29 致谢，时间点对应含现场英译的公开录像。[官方录像](https://www.youtube.com/watch?v=N-dPDsLTrTE) · [公开转录](https://dklassic.github.io/GDC-transcript/?v=N-dPDsLTrTE)

## 闸门遇到阻力时，先让它服从碰撞

《旷野之息》的八爪怪气球已经可以黏到别的物体上，给物体增加浮力。续作早期，制作组用上一作的引擎把场景里现成的东西硬接起来，试出木板和从迷宫借来的齿轮也能组成一辆车。等到「究极手」把这种组合交到玩家手里，任何靠动画强行推过接触点的机构都变成了麻烦。旧版闸门由运动学刚体沿规定轨迹移动，动态物体产生的反作用力改变不了它的运动，卡在门下的东西只好承受求解器为消除重叠而给出的修正。Takayama 把门改为动态刚体，通过滑动约束限制运动方向，再由马达驱动。闸门因此可以沿原来的方向开合，也能在受阻时和门下的东西一起结算接触。冰块仍是一条思路，撑门也成了可行的解法。[06:42，气球与拼装原型](https://www.youtube.com/watch?v=N-dPDsLTrTE&t=402s) · [13:41，运动学刚体的代价](https://www.youtube.com/watch?v=N-dPDsLTrTE&t=821s) · [17:14，换掉闸门的驱动方式](https://www.youtube.com/watch?v=N-dPDsLTrTE&t=1034s)

## 桨轮船由轮子和水共同决定怎么走

讲演把轮子拆成轮体、马达和轴三个刚体。马达带动轮体，车轮接触地面后靠摩擦传递驱动力。相同的轮子装到水里的木板上，水体会按物体沿速度方向的投影面积计算阻力，板面迎着水和板沿切过水有不同反应。这样，桨轮船的运动来自部件与水体各自已有的规则。为了让这种组合仍符合玩家预期，团队也会调整参数。例如木板为了容易看见和拿取而做厚，如果照几何体积和材料密度直接算质量，就会重得不像一块木板，所以美术、设计和程序需要一起校正质量及转动惯量。这里的通用性依赖一整套可校验的部件参数，只有能被放进实际关卡的组合才有价值。[23:25，桨轮船与轮体结构](https://www.youtube.com/watch?v=N-dPDsLTrTE&t=1405s) · [25:09，按投影面积算水阻](https://www.youtube.com/watch?v=N-dPDsLTrTE&t=1509s) · [28:50，材料属性和形状的校正](https://www.youtube.com/watch?v=N-dPDsLTrTE&t=1730s)

## 先决定声音怎样产生，再决定它从哪儿传过来

Osada 拿一辆拼装车说明声音的两层工作。第一层根据刚体怎样运动、尺寸和材质如何，生成车轮滚动、木板振动和链条作响的声音。再换成桨轮船，轮子和木板同水的接触就会提供另一组声音。第二层处理传播，空气对高频的吸收更明显，声音走远时会变闷。室内混响可由墙面距离和材料吸声等数据推算，洞穴里的遮挡则借用地形体素查找传播路径，门的开合也能改变结果。朝向等听者计算以镜头位置为依据，而遮挡路径从声源查到林克的位置。这一拆分保留了第三人称镜头的空间感，也使隔墙听到什么主要取决于角色身处何处。[47:15，空气吸收](https://www.youtube.com/watch?v=N-dPDsLTrTE&t=2835s) · [50:26，自动估算混响](https://www.youtube.com/watch?v=N-dPDsLTrTE&t=3026s) · [52:23，体素路径与听者位置](https://www.youtube.com/watch?v=N-dPDsLTrTE&t=3143s) · [57:05，拼装车怎样发声](https://www.youtube.com/watch?v=N-dPDsLTrTE&t=3425s)

## 用一扇闸门检查两套系统能否接上

做原型时，可以在同一条短走廊摆一扇电机闸门、一块楔形木块和一个持续发声的物体。先固定镜头与音量，用木块阻止闸门落下，记录门的最低位置、楔块的位移，以及声音在门开、门关和留缝时的变化。再让角色贴墙走、镜头绕到门的另一边，听声音是否随镜头绕行而突然穿墙。门遇到阻力时，可以请玩家先猜它会停在哪里，再实际塞进木块，查看物理结果能否被预判。转动镜头时，则可以关掉画面，试试仅靠声音能不能判断自己与声源之间隔着什么。
