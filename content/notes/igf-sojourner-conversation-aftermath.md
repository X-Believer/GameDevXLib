---
title: "《Signs of the Sojourner》为什么让一次谈崩的对话也算进旅程？"
subtitle: "Echodog Games 把交流做成协作出牌，再用牌组和后续关系承接误会，让玩家愿意与说过的话相处。"
kind: "开发者访谈"
group: "Game Developer · Road to the IGF"
year: "2021"
categories: ["industry","design"]
sourceAuthors: ["Joel Couture"]
interviewees: ["Dyala Kattan-Wright","Holly Rothrock","Zach Vinless"]
keywords: "Signs of the Sojourner Echodog 对话系统 卡牌 关系 叙事分支 失败推进"
status: "IGF 系列原创访谈专题研读 · 对话结果与叙事规模"
sources: [{"label":"Echodog Games · 对话协作、后续状态与分支规模","url":"https://www.gamedeveloper.com/design/creating-conversations-from-card-game-mechanics-in-i-signs-of-the-sojourner-i-","interview":{"format":"公开文字访谈","guest":"Dyala Kattan-Wright / Holly Rothrock / Zach Vinless"}}]
---

在《Signs of the Sojourner》的旅途中，玩家随商队离开家乡，把沿途结识的人与见闻带回自家的店铺。每当与新旅伴展开交谈，双方会轮流打出带有符号的卡牌，试图让相邻牌面的符号顺利衔接。下一句话能否接得上，既取决于各自手牌的构成，也受限于对方刚打出的牌留下了什么接口。从这层基础交互机制切入，便能看清开发团队为何没有把单次对话的收尾处理成简单的答题对错。

<span id="把谈赢这个人从任务目标里拿走" aria-hidden="true"></span>
## 放弃“谈赢”目标，让对话摩擦成为推进动力

常规叙事游戏遇到沟通受阻时，往往会提供重来机会，但这在无形中强化了“寻找系统默认标准答案”的解谜心态。Echodog 的开发者希望呈现的交谈，既能达成默契合作，也允许产生现实里的摩擦。一旦一次没谈拢就弹出重试提示，玩家就会把分歧当成操作失误；团队因此选择让剧情在分歧后继续向前推进，把历次交往的累积影响沉淀到人物关系和牌组变化中。哪怕上一回说错了话，旅途中依然可能与对方再次碰面，而过往的龃龉正为下一次开口赋予了新的分量。[开发团队谈对话为何能继续推进](https://www.gamedeveloper.com/design/creating-conversations-from-card-game-mechanics-in-i-signs-of-the-sojourner-i-)

<span id="让重要后果有回声不必让每张牌都有专属台词" aria-hidden="true"></span>
## 聚焦整体合拍度，用克制的文本回应关键变化

要让过往交谈产生后续影响，并不意味着必须为每一种细微的出牌组合撰写专属分支。在《Signs of the Sojourner》中，有的角色会在重逢时调整某句台词，以此回应前一次的交流状态或玩家随后的举动；也有一些故事线在牌局结束时便当场收束。开发团队曾尝试过根据使用频率最高的符号来直接改变剧情走向，但最终还是将重心放在整场对话整体是否合拍上。开发者认为，玩家本身已经能从抽象的卡牌连接中脑补出人物聊天的神态与氛围；若执意为每种细小变化另写对白，不仅会大幅拉高文本制作量，多出来的许多回应也未必能被玩家真正记住。[访谈关于叙事组合数量的回答](https://www.gamedeveloper.com/design/creating-conversations-from-card-game-mechanics-in-i-signs-of-the-sojourner-i-)

<span id="测一次后续碰面而不只测当场的反馈" aria-hidden="true"></span>
## 用跨场景重逢验证关系传达，而非只盯当场反馈

如果开发者在设计类似系统时希望评估叙事传达是否到位，不妨将测试重心从单局内的即时反馈转向后续的跨地点碰面。具体来说，可以编写两场发生在不同地点的会面：第一场允许双方在误会中收场，第二场则只安排一句台词和一个选项来体现对方对上次交谈的印象。测试时可以询问玩家，为何在第二次见面时改变了说法，以及如果重来，第一场的哪一步最想换一种打法。如果玩家能够清楚说出两次会面之间的情感或逻辑联系，那么这样简短的后续呼应便已足够；反之，如果玩家脑海里只记得出牌带来的数值加减分，就值得重新审视表现关系变化的文本与牌面反馈设计。
