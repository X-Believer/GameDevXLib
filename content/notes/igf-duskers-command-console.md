---
title: "《Duskers》为什么请玩家给无人机打字下令？"
subtitle: "Tim Keenan 把孤独感做进输入方式。指令既能延伸人的能力，也在提醒玩家隔着屏幕和机器打交道。"
kind: "开发者访谈"
group: "Game Developer · Road to the IGF"
year: "2017"
categories: ["industry","design"]
sourceAuthors: ["Joel Couture"]
interviewees: ["Tim Keenan"]
keywords: "Duskers Misfits Attic 无人机 命令行 输入界面 叙事氛围 设计支柱 GDC"
status: "IGF 系列文字访谈专题研读 · 老旧设备与操作方式，附同题演讲"
sources: [{"label":"Tim Keenan · 老旧设备与命令行问答","url":"https://www.gamedeveloper.com/design/road-to-the-igf-misfits-attic-s-i-duskers-i-","interview":{"format":"公开文字访谈","guest":"Tim Keenan"}},{"label":"GDC 官方视频 · Finding Duskers: Innovation Through Better Design Pillars","url":"https://www.youtube.com/watch?v=kzQDVtysXjA"},{"label":"GDC Vault · Finding Duskers 场次","url":"https://www.gdcvault.com/play/1024176/Finding-Duskers-Innovation-Through-Better"}]
---

在《Duskers》中，玩家坐在控制台前，向废弃太空货船里的无人机发送指令以抢救物资。你输入的每一行命令，都会直接对应船舱里的某扇闸门、某条走廊或某台特定设备。一旦遇到电力吃紧、零件告急，且船内潜伏着未知危险的情况，控制室与危险现场之间的这段空间距离，就会直接限制你的视野范围，并左右你能提供多直接的支援。

<span id="从两个人的太空打捞变成一张控制台" aria-hidden="true"></span>

## 从双人太空打捞到单人控制台

这款游戏最初并非设计为单人操作。开发者 Tim Keenan 起初构想的是一种双人合作打捞废弃飞船的模式：一名玩家留在控制室协调，另一名玩家亲自进入船舱行动。后来在评估并确定项目体量时，Keenan 保留了自己最想体验的控制室操作员角色，把原本由同伴承担的进舱任务交给了无人机。随着废弃货船的破败感与老旧设备的形象逐渐确立，原本偏向“伙伴喜剧”的故事基调，也自然转向了更强烈的孤立感与不安氛围。 [Keenan 谈概念与老旧设备](https://www.gamedeveloper.com/design/road-to-the-igf-misfits-attic-s-i-duskers-i-)

<span id="一条指令同时解释了我能做什么我身在何处" aria-hidden="true"></span>

## 为什么选择键入指令而非鼠标框选

从纯功能实现的角度看，常规的鼠标拖框与右键点击同样能够调度单位。但要求玩家输入机器可识别的文本指令，能让人在操控过程中始终明确一件事：真正深入危险船舱执行任务的是机器，而自己始终隔着一段距离坐在控制台前。

Keenan 在观察中还发现，即便面对的是纯文本接口，玩家依然很容易给这些无人机赋予个性。初上手时，这套操作界面会让设备显得冰冷且陌生；可一旦某台无人机带你脱离险境，这种生疏感反而会转化为对仅存同伴的珍视。若想进一步了解该作在开发过程中如何取舍设计支柱，可以参考开发者在 GDC 发表的另一场演讲。 [官方演讲录像](https://www.youtube.com/watch?v=kzQDVtysXjA)

<span id="用相同命令做两个小样" aria-hidden="true"></span>

## 建议的原型对照测试方法

如果想在自己的项目中验证“操作距离”对沉浸感的影响，本文建议用同一张地图和“接回受损无人机”这一相同任务，分别搭建“点击目的地”与“打字输入指令”两个对照原型进行试玩测试：

* **观察首次指令成功率**：记录新玩家在第一次尝试时，能否顺利发出正确的接回指令。
* **追问空间代入感**：在任务结束后询问试玩者，“你觉得自己当时身处行动现场，还是在远程工作？”
* **优先排查交互门槛**：如果试玩者把大部分时间都耗费在输入语法错误上，应优先完善可用命令列表与错误反馈提示，然后再去评估这段操作距离究竟能承载多少孤独感。
