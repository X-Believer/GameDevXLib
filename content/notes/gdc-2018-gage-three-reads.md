---
title: "旁观者能在三秒内读懂你的游戏吗？"
subtitle: "从《Typeshift》一次容易被忽略的变色，到《Sage Solitaire》空手时仍然留下的按钮，拆解界面中的阅读顺序。"
year: "2018"
kind: "GDC 精读"
group: "GDC 2018"
categories: ["gdc","design"]
speakers: ["Zach Gage"]
keywords: ["Zach Gage","Three Reads","Subway Legibility","Typeshift","Sage Solitaire","视觉层级","交互动画","信息设计"]
status: "全场转录精读"
sources: [{"label":"GDC 官方 · 讲演录像","url":"https://www.youtube.com/watch?v=YISKcRDcDJg"},{"label":"GDC Vault · 场次与讲者","url":"https://gdcvault.com/play/1024925/Building-Games-That-Can-Be"},{"label":"讲者的文字与演讲目录","url":"https://www.stfj.net/text/"},{"label":"对应公开录像的英语机器转录","url":"https://dklassic.github.io/GDC-transcript/?v=YISKcRDcDJg"}]
related: ["gdc-2018","gdc-2019-spire"]
---

你站在地铁上，从邻座手机上瞥见一盘游戏。还没读过教程，你就已经在心里替他走下一步。Zach Gage 把这种体验作为设计目标：第一眼让人知道自己可以做什么，靠近以后再解释哪些规则会改变决定。

**阅读材料。** 本文按 GDC 2018 官方录像核读其对应的 632 条英语机器转录，从 00:06 开场到 25:27 主持人收尾，含关于预告片、商店图标和截图的问答。文章的画面练习为本站设计。[场次记录](https://gdcvault.com/play/1024925/Building-Games-That-Can-Be) · [全场转录](https://dklassic.github.io/GDC-transcript/?v=YISKcRDcDJg)

Zach Gage 从旁观者的第一眼讲到玩家操作后的反馈。拿《Typeshift》为例，玩家滑动一列字母，让横排拼出有效单词。正确组成一次单词以后，仍要看哪些字母还没被用上。这个从「我拼成了什么」到「我还漏了什么」的转移，正好说明画面先后回答不同的问题。[GDC 场次与示例](https://gdcvault.com/play/1024925/Building-Games-That-Can-Be)

## 从远处走向一张海报

Gage 先让听众想象一张演唱会海报。远处要能认出演出者；走近之后才会关心日期和地点；决定参加才值得读票价等细节。在游戏里，三次阅读意味着玩家会按问题逐层走近。在《Into the Breach》的截图上，棋盘与大型单位先建立局面，回合和任务信息才有了对象，局部数值又帮助玩家决定下一步。新手无须在同一眼把三层都读完。同理，一个把所有字段都画得足够大的 HUD 仍可能很难读，因为眼睛还没有理由先看其中任何一处。[04:00 起，海报与战棋截图](https://www.youtube.com/watch?v=YISKcRDcDJg&t=240s)

## 《Typeshift》的颜色为何看起来只是庆祝效果？

玩家真正的目标是让每个字母至少用到一次，有些人却以为要找齐全部单词。拼出单词时对应字块会变色，玩家的注意力恰好留在刚拼好的词上，很容易把颜色当作装饰。Gage 展示了一个当时准备推出的修改：把变色做成沿字块依次发生的短动画，稍稍延后，让这次状态更新独占片刻注意力。演讲里把它作为待验证的修正，没有公布改版后的测试结果。[13:00 起，《Typeshift》的误读](https://www.youtube.com/watch?v=YISKcRDcDJg&t=780s)

《Sage Solitaire》展示了另一种安排。没有选出牌型时，平时展示牌型的位置仍留下查询牌型的入口。新玩家顺着阅读次序得到了一条提示：这个接龙游戏关心的是组成哪种扑克牌型。若把帮助缩成角落图标，同一句说明仍然存在，却失去了被旁观者自然发现的机会。[16:00 起，空手状态与帮助入口](https://www.youtube.com/watch?v=YISKcRDcDJg&t=960s)

给观看截图的人安排三秒是为了固定观察条件；给实际玩家看刚才那次颜色改变，则要让他先完成拼字再问看到什么。如果两项结果不同，可以从画面层级和行动时机分别下手。光让按钮更大，不一定能让玩家在拼好词以后看到剩余任务。

## 用一道问题测试每一层

准备同一局面的两张截图，再录一小段状态变化。第一轮只给对方三秒，请他说出“现在大概可以做什么”；第二轮不限时，请他指出“哪条规则影响这一步”；第三轮播放短片，请他解释刚才哪项持久状态变了。第一个问题答对、第三个答错时，与其再堆一行教程，不如试着改变状态提示出现的时机。反过来，如果三秒后连棋盘和玩家单位都找不到，优先处理布局比打磨那段动画更值得。
