---
title: "十秒涂鸦里，玩家什么时候从乱按变成了真正的创作者？"
subtitle: "《Become a Great Artist in Just 10 Seconds》的两位作者观察到，个人画风往往起于几个可以重复使用的键。"
kind: "开发者访谈"
group: "Game Developer · Road to the IGF"
year: "2015"
categories: ["industry","design"]
sourceAuthors: ["Kris Graft"]
interviewees: ["Andi McClure","Michael Brough"]
keywords: "Become a Great Artist in Just 10 Seconds Ludum Dare 生成艺术 键盘 滤镜 创作工具 个人风格"
status: "IGF 系列原创访谈专题研读 · 原型转向及玩家行为"
sources: [{"label":"Kris Graft 对话 Andi McClure、Michael Brough","url":"https://www.gamedeveloper.com/design/road-to-the-igf-mcclure-and-brough-s-i-become-a-great-artist-in-just-10-seconds-i-","interview":{"format":"公开文字访谈","guest":"Andi McClure / Michael Brough"}}]
---

<span id="还没开始做战斗滤镜已经好玩了" aria-hidden="true"></span>

## 在战斗系统之前先验证滤镜手感

在 2015 年 Kris Graft 对 Andi McClure 与 Michael Brough 的 Road to the IGF 访谈中，两位作者回顾了《Become a Great Artist in Just 10 Seconds》的早期开发过程，这段经历恰好展示了玩法方向与玩家交互习惯是如何一步步成形的。

这款作品最初并不是作为绘画工具来构思的。McClure 原本打算制作一款街机游戏，设想让玩家的每一次攻击都通过生成艺术技术改变整个画面。按照这个方向，两人先着手搭建了一批图形滤镜。但在实际测试这些视觉效果时，Brough 发现，即便还没有把战斗系统做出来，单靠按键触发画面变化的过程就已经足够有趣，于是提议干脆把项目改成一个绘画程序。

Brough 在访谈中提到，这个原型在 Ludum Dare 的 72 小时内完成主体制作，之后又花了一天时间进行修整。因为每次按键带来的画面反馈在早期阶段就能够直接拿来体验，团队不需要等到完整战斗循环成型，就能观察人们如何与这些图形规则互动。 [原访谈的概念与开发时间问答](https://www.gamedeveloper.com/design/road-to-the-igf-mcclure-and-brough-s-i-become-a-great-artist-in-just-10-seconds-i-)

<span id="第一次偶然画出来第二次有意再做一遍" aria-hidden="true"></span>


## 从偶然出彩到刻意重现，再到十秒复现测试

当工具把每一次输入都变成肉眼可见的画面变化时，玩家往往会经历一段从试探到掌控的转变。据 McClure 观察，不少玩家一开始只是随意敲击键盘；一旦某张生成的画面特别合眼缘，他们就会回头尝试重现刚才的组合键或按键顺序，并在反复练习中逐步形成可辨认的个人风格，同时减少按动那些破坏力很强的键。鲜明的视觉反馈给了玩家值得记住的线索，而重复尝试则让“偶然撞上的效果”有机会变成“可以有意识调出的结果”。 [作者谈首次试玩与长期使用](https://www.gamedeveloper.com/design/road-to-the-igf-mcclure-and-brough-s-i-become-a-great-artist-in-just-10-seconds-i-)



## 给创作原型加一场复现测试

要检验这种从乱按到有意控制的转变是否成立，本站建议给创作原型安排一场假设性的十秒复现测试：先让玩家自由画十秒并挑出一张最喜欢的画面，再让他们从空白画布出发试着做出一张近似版本。观察时除了记录是否重现成功，也可以请玩家说明自己想保留的纹理或颜色，以及最担心哪次按键会破坏原有设计；若玩家连最基础的效果都无法刻意重现，本站建议优先检查并加强操作与结果之间的对应关系，而若大家交出的作品都高度相似，则值得进一步扩大不同操作之间的组合空间。
