---
title: "《Unpacking》里那块差一点放得下所有杯子的隔板，为什么很重要？"
subtitle: "技术总监 Tim Dawson 讲了一个具体的空间选择。房间给玩家一点摩擦，摆成什么样才好看则由玩家自己定。"
kind: "开发者访谈"
group: "Game Developer · Road to the IGF"
year: "2022"
categories: ["industry","design"]
sourceAuthors: ["Joel Couture"]
interviewees: ["Tim Dawson"]
keywords: "Unpacking Witch Beam 收纳 物品叙事 空间设计 自我表达 关卡 通关判定"
status: "IGF 系列原创访谈专题研读 · 房间表面、放置与自由度"
sources: [{"label":"Tim Dawson · 房间布局与自由放置两组问答","url":"https://www.gamedeveloper.com/design/telling-story-someones-belongings-unpacking","interview":{"format":"公开文字访谈","guest":"Tim Dawson"}},{"label":"GDC Vault · Witch Beam 的物件叙事演讲场次","url":"https://gdcvault.com/play/1027934/Independent-Games-Summit-Unpacking-a"}]
---

<span id="一件物品能放哪和玩家愿意把它放哪" aria-hidden="true"></span>

## 一只放不进的杯子，如何改写整个厨房的动线

打开纸箱、取出生活用品并安置进新住处，这是《Unpacking》贯穿人物多次搬家的核心循环。面对一屋子待归位的物品，有的玩家只想尽快把箱子清空，而另一些玩家会为了把原本属于同一套的几只杯子摆在一起，主动去腾挪其他已经放好的物件。在 Joel Couture 为 Game Developer 撰写的访谈中，开发团队 Witch Beam 的联合创始人 Tim Dawson 分享了他们如何利用空间限制来引导这种自发行为。本文将由 GameDevXLib 结合设计视角进行解读，探讨有限的搁板究竟是如何促成玩家的个性化决策。

Tim Dawson 曾观察到，有玩家为了保住一套杯子的完整性，不惜重新调整了整个厨房的收纳格局。由于游戏本身允许许多种合理的摆放方案，执意让杯子成套聚拢并非关卡的硬性要求，而是玩家自己给自己设立的秩序难题。开发团队在设计时有意缩减了部分架子的长度，使得同类物件未必能顺理成章地并排放在一起；有时抽屉里的杂物必须旋转角度才能勉强全塞进去，而一旁的台面其实还留有空位。 [Dawson 谈空间约束和玩家自订规则](https://www.gamedeveloper.com/design/telling-story-someones-belongings-unpacking)正是这种局部空间上的不宽裕，让玩家在反复权衡哪件物品该挨着哪件时，甘愿多花上好几步操作。

<span id="有限的搁板比一个装修分数更能引出取舍" aria-hidden="true"></span>

## 宽松验证与物件质感：比“装修评分”更有效的叙事支点

如果系统直接对微波炉的摆位或玩家收拾的速度进行量化打分，玩家很快就会去摸索并迎合评分规则，原本属于个人的生活习惯便容易让位给所谓的“标准答案”。开发团队避开了这种做法，选择在所有纸箱清空之后，才对物品的放置结果进行带有一定宽松度的验证，从而把来回尝试与调整的自由留给过程本身。

除了空间验证的留白，物品自身的视觉细节也在默默承担着叙事功能。同样是一把锅铲，如果它来自主角父母的旧家，其表面的磨损程度与颜色便可能与新买的一把有所不同。 [关于计分与物件来源的问答](https://www.gamedeveloper.com/design/telling-story-someones-belongings-unpacking)这些带有时间痕迹的质感，配合不被分数催促的整理节奏，让玩家在决定物品去留与归属时，自然而然地拼凑出角色的生活经历。

<span id="只改搁板长度再请玩家介绍他的厨房" aria-hidden="true"></span>

## 原型测试建议：只缩短一块隔板，观察玩家的表达

在设计类似的空间整理机制时，可以通过一组对照测试来检验空间限制是否真正转化为角色表达。具体做法是搭建两个包含完全相同物品、且可用总面积一致的房间：第一间允许玩家把同类物品整齐地排成一排；第二间则刻意从其中一块搁板上挪走少许长度，再将这部分空间补足到房间的其他位置。

测试完成后，不妨询问测试玩家最不愿搬走哪件东西，以及他们打算如何安排这些物品的日常使用。如果那块变短的隔板能引出玩家主动聊起自己平时爱喝哪种茶、习惯把茶具放在哪，说明这种空间约束成功兼顾了物理收纳难题与个人习惯的流露；反之，如果受限的隔板在测试中只引发了反复的碰撞失败与操作受挫，那么开发团队就该优先检查物品的吸附机制与尺寸视觉反馈是否足够清晰。
