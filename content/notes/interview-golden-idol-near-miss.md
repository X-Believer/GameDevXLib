---
title: "《金偶像谜案》为什么只提示“最多错两处”，却不标出错在哪里？"
subtitle: "设计师 Andrejs Klavins 要让侦探有办法表达推理结果，又免得逐格试词成为最快的通关方式。"
kind: "开发者访谈"
group: "Game Developer · 开发者专访"
year: "2022"
categories: ["industry","design"]
sourceAuthors: ["Joel Couture"]
interviewees: ["Andrejs Klavins"]
keywords: "The Case of the Golden Idol 金偶像谜案 推理 输入验证 填空 证据 提示 解谜"
status: "Game Developer 独立原创访谈专题研读 · 推理输入和提供反馈"
sources: [{"label":"Andrejs Klavins · 词槽、验证粒度与思考路径","url":"https://www.gamedeveloper.com/design/case-of-the-golden-idol","interview":{"format":"公开文字访谈","guest":"Andrejs Klavins"}}]
---

## 人已经想通了，系统怎样知道？

游戏把十八世纪的一系列命案留在可反复查看的场景里。玩家调查人物、文件和物件，从中取得人名或动作词，再把词填到叙述事件的卷轴上。在填完「谁做了什么」之前，你也许会再打开一份旧信，核对两个人究竟是不是同一家庭的成员。这个从观察到填写之间的往返，是讨论校验提示时需要保住的动作。

开放式文字输入允许玩家自己组织结论，但即使猜对凶手，也可能被措辞和语法卡住。另一端是列出三个完整答案供挑选，读选项本身就可能泄露关键推断。Andrejs Klavins 解释，《金偶像谜案》在卷轴上提供语法和语义框架，再让玩家用场景里获得的词填空。玩家能表达理解，仍要自己把人物、行动和因果联系起来。[访谈关于解答输入的问答](https://www.gamedeveloper.com/design/case-of-the-golden-idol)

## 验证得太细，会把演绎变成排列组合

手里只有一小袋词，哪格填对就亮哪格，玩家很快会把亮着的词留下，挨个试剩下的空格。整份卷轴只给一个错误提示，已经推得很接近的人又不知道哪里有进展。团队最后在错了两格以内时报告接近正确，让玩家能暂时保留大方向，回现场找那处解释不通的地方。 [Klavins 谈“两处或更少”的来由](https://www.gamedeveloper.com/design/case-of-the-golden-idol)

## 给一条案情做三种反馈，观察玩家还看不看现场

拿一段原创失物谜题，分别做逐格报错、整句报错、只提示接近正确的版本。记录玩家改答案之前有没有回头查看证据，能否说出哪条线索令他改主意，以及卡在最后一格时会怎么做。这样比较的是反馈改变了哪种行为，而不只是哪个版本让人更快通关。
