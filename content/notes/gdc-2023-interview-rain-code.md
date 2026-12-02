---
title: "《雾雨谜宫》为什么坚持让玩家找齐证据？"
subtitle: "小高和刚在 GDC 2023 谈到一条办案规则。沿调查、对质和角色能力追下去，再用一部剧院货梯测试玩家究竟卡在哪里。"
kind: "开发者访谈"
group: "GDC 2023"
year: "2023"
categories: ["gdc", "design", "authors"]
keywords: ["Master Detective Archives", "RAIN CODE", "超侦探事件簿 雾雨谜宫", "Kazutaka Kodaka", "小高和刚", "推理游戏", "证据", "Solution Key", "Forensic Forte", "谜题设计", "叙事关卡", "GDC Expo", "Gematsu", "Shacknews"]
interviewees: ["Kazutaka Kodaka"]
sourceAuthors: ["Sal Romano", "Nick Tan"]
status: "访谈全文精读"
related: ["gdc-2023", "gdc-2020-baba-rules", "interview-outer-wilds-pathing"]
sources:
  - label: "Gematsu · Sal Romano 在 GDC 2023 采访后刊出的十四问"
    url: "https://www.gematsu.com/2023/03/master-detective-archives-rain-code-interview-with-kazutaka-kodaka-at-gdc-2023"
    interview: {format: "GDC 现场采访", guest: "Kazutaka Kodaka"}
  - label: "Shacknews · Nick Tan 的同届采访，演示报道之后附十问"
    url: "https://www.shacknews.com/article/134770/mystery-detective-archives-rain-code-preview-gdc-2023"
  - label: "Spike Chunsoft · 旧金山 GDC Expo 参展安排及编剧身份"
    url: "https://www.spike-chunsoft.com/news/gdc2023/"
  - label: "Spike Chunsoft · 谜迷宫中的陈述、选证与反驳操作"
    url: "https://www.spike-chunsoft.com/news/master-detective-archives-rain-code-areas-mystery-labyrinth-reasoning-deathmatch-basics-and-more-revealed/"
---

记者问小高和刚，调查时漏掉证据，能否把这个错误一路带进推理？他的回答很明确。《超侦探事件簿 雾雨谜宫》要求玩家收齐本案所需证据，小死神才会开启谜迷宫。这给关卡设计师留下一道有意思的题。既然每个人进门时手里的材料都齐了，接下来究竟在考什么？下文涉及游戏开场的城市设定和办案机制，最后一节会揭示本站原创货梯题的解法。[Gematsu 第 3 问](https://www.gematsu.com/2023/03/master-detective-archives-rain-code-interview-with-kazutaka-kodaka-at-gdc-2023#:~:text=During%20an%20interrogation)

这是旧金山 GDC 2023 展会期间的媒体采访。Sal Romano 于 3 月 28 日在 Gematsu 刊出十四组问答。Nick Tan 次日在 Shacknews 刊出自己观看二十分钟演示后的另一组十问，文中标明由公关代表现场口译。下文的问号编号按各家公开稿的提问顺序计算。发行商的展会公告也列出了主编剧小高和刚和闭门展示安排。[Gematsu 访谈](https://www.gematsu.com/2023/03/master-detective-archives-rain-code-interview-with-kazutaka-kodaka-at-gdc-2023) · [Shacknews 访谈](https://www.shacknews.com/article/134770/mystery-detective-archives-rain-code-preview-gdc-2023) · [发行商参展公告](https://www.spike-chunsoft.com/news/gdc2023/)

## 拿到线索之后，玩家还要完成一次判断

主角幽玛借助其他侦探的特殊能力调查现场，有些发现会成为可在谜迷宫中再调用的 `Solution Key`。到了对质环节，眼前有一段具体陈述，玩家要挑出能推翻它的证据。发行商进一步解释，画面中还会混入与核心问题无关的干扰陈述；排除干扰、识别矛盾、选对证据是三件可以区分的事。[Gematsu 第 1、6、7 问](https://www.gematsu.com/2023/03/master-detective-archives-rain-code-interview-with-kazutaka-kodaka-at-gdc-2023#:~:text=Will%20there%20be%20an%20easy%20way) · [发行商对对质操作的说明](https://www.spike-chunsoft.com/news/master-detective-archives-rain-code-areas-mystery-labyrinth-reasoning-deathmatch-basics-and-more-revealed/)

从设计上看，证据齐全给了关卡作者一项保证。写到第二段陈述时，可以假定玩家已经看过那张单据，却仍然要考虑玩家把单据的哪一行当成了要点。因此，测试中听到“我知道要用哪张，但没来得及选”和“这两张都能证明他说错了”，应该回到不同地方改。前一句值得检查操作时间和选证界面；后一句值得先重读陈述，看看它有没有把时间、地点或对象交代清楚。

## 写案件可以从答案出发，也可以从一种能力出发

Gematsu 第 11 问问的是人物怎么做出来。小高和刚给了两种工作顺序。有些案件先成形，团队再回头找能协助调查的能力；有时先有一种值得一试的能力，再围绕它构思案件。游戏里有能穿墙的侦探。Shacknews 还问到不同的能力，小高列举了变装与控制动物。它们改变的是玩家可以去哪里、通过谁、看到哪一种事实。[Gematsu 第 11 问](https://www.gematsu.com/2023/03/master-detective-archives-rain-code-interview-with-kazutaka-kodaka-at-gdc-2023#:~:text=What%20was%20the%20process) · [Shacknews 第 7 问](https://www.shacknews.com/article/134770/mystery-detective-archives-rain-code-preview-gdc-2023#:~:text=Are%20you%20sharing%20any%20information)

可以这样检查自己的原型。先在纸上写“穿墙后看到了什么”，再另起一行写“看到它之后，还要判断什么”。如果两行填的都是“谁拿走了道具”，这次能力展示已经把后续谜题答完了。若第一行只是“后台有第二个道具箱”，玩家仍得核对箱上的编号、证言里指的箱子以及它们何时出现。反过来从案件出发，也可以问一句：同一事实若能隔窗清楚看见，是否还值得为这一幕单做穿墙？

## 同一座城可以自由调查，案件仍然有顺序

第 4 问里，小高把城市描述成先选街区、再进入探索的结构。主线把玩家带到不同地点，居民可以给支线任务。另一场采访追问城市为何积下悬案，他把设定落在信息如何流动上：城市与外界隔绝，企业控制当地秩序，对企业不利的案件可能被压下去。这样，外来侦探为什么要介入、有些人为何不愿说明情况，都能从同一座城的处境推出来。[Gematsu 第 4、12 问](https://www.gematsu.com/2023/03/master-detective-archives-rain-code-interview-with-kazutaka-kodaka-at-gdc-2023#:~:text=Kanai%20Ward%20isn%E2%80%99t%20really) · [Shacknews 第 5、6 问](https://www.shacknews.com/article/134770/mystery-detective-archives-rain-code-preview-gdc-2023#:~:text=there%20is%20a%20mega-corporation)

Shacknews 第 8 问把这种结构的代价问得很直接。第一次办案时，玩家还不知道真相；第二遍可能回来看漏掉的故事、换一套语音，谜底本身的吸引力已经变了。结合第 9 问提到的侦探支线，可以给叙事关卡定两个不同的试玩目标。初次游玩看玩家能否凭手头材料完成一次推断，回访看某个配角是否值得再去找。两者用同一个“通关次数”来衡量，很难知道哪段内容起了作用。[Shacknews 第 8、9 问](https://www.shacknews.com/article/134770/mystery-detective-archives-rain-code-preview-gdc-2023#:~:text=Are%20there%20any%20ideas%20about%20replayability)

## 推翻证词之后，还可以改变对一个人的看法

小高谈人物时从玩家对角色的第一印象说起，再看角色遇到压力会如何变化；这种变化甚至可能让人失望。他也谈到，新 IP 给了团队把推理做成 3D 冒险的机会，希望习惯其他类型的玩家愿意走进来。两点放在一起，制作原型时就有了一个比“做一段更大的迷宫”更具体的问题：玩家亲自拿出一条证据之后，有没有机会看到对方怎么反应？[Gematsu 第 8、10 问](https://www.gematsu.com/2023/03/master-detective-archives-rain-code-interview-with-kazutaka-kodaka-at-gdc-2023#:~:text=high-stress%20situations)

例如，白盒里先让一位管理员很肯定地报出设备运行时间。玩家指出记录与口述不符后，给管理员一句承认记错的话，或者让他避开玩家的目光，转而追问记录是谁抄的。两种写法可以共用同一道题、同一份证据，留给下一幕的人物关系却不同。试玩结束时分别问“哪句话站不住脚”和“你还愿意请他帮忙吗”，能把推理是否读懂和人物印象是否改变分开看。

## UE 白盒练习：这架钢琴能在 18:10 乘货梯上楼吗？

以下是本站设计的无剧透练习。用两个 UE 房间搭一楼值班室和二楼排练厅。玩家收到一句待核对的话：“备用钢琴是 18:10 坐北货梯从一楼运到二楼的。”做两张可以点开重读的证据卡。第一张是货梯的实际运行日志，显示 18:00 至 18:30 轿厢一直停在一楼。第二张是 18:20 的舞台照片，只能看清台上有架钢琴。两份记录使用同一时钟。

| 试玩位置 | 让玩家做什么 | 观察哪一种错误 |
| --- | --- | --- |
| 只看完照片 | 尝试进入对质，再自行返回值班室 | 若玩家不知道还有材料，先修调查提示。此刻还无法观察他的选证能力。 |
| 两张卡都已拿到 | 从“18:10 乘北货梯上楼”和“18:20 台上有钢琴”中选出可证伪的说法，再挑一张证据 | 正确组合是第一句和运行日志。照片支持第二句，却无法证明琴用了哪部货梯。 |
| 同一玩家换成不限时版本 | 保留原题；允许随时调出证据，把选择理由说给旁观者 | 若口头能解释矛盾、限时版却反复错过操作窗口，记录这两种表现，再决定是否调慢呈现速度。 |

同一人第二次做题已经见过题目。这次重试适合听他解释；要比较时限本身，再准备一道难度相近的新题，让两组初见玩家交换限时与不限时的顺序。

最后做一次对照，把“实际运行日志”换成一张“计划检修单”，时间原样保留。**这时现有材料已经不足以严格推翻那句证词。** 让另一位初次试玩的人指出缺哪条事实。如果界面仍强迫他选择原来的正确答案，暴露出来的是谜题自己的证据链。只统计找到了几张卡，会把这两版记录成完全一样的一次成功调查。
