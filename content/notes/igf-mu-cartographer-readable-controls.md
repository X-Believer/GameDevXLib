---
title: "《Mu Cartographer》不解释外星机器，玩家凭什么能把它学会？"
subtitle: "Titouan Millet 从一套着色器演示出发，用可以重复的结果，把试着拨一下旋钮变成可积累的知识。"
kind: "开发者访谈"
group: "Game Developer · Road to the IGF"
year: "2017"
categories: ["industry","design"]
sourceAuthors: ["Joel Couture"]
interviewees: ["Titouan Millet"]
keywords: "Mu Cartographer ShaderForge 程序生成 UI 教学 发现 参数 可视反馈 Game Jam"
status: "IGF 系列原创访谈专题研读 · 参数与地貌反馈"
sources: [{"label":"Titouan Millet · 外星控制台与程序地貌问答","url":"https://www.gamedeveloper.com/design/road-to-the-igf-titouan-millet-s-i-mu-cartographer-i-","interview":{"format":"公开文字访谈","guest":"Titouan Millet"}}]
---

## 一台好玩的机器，第一次摸它也该有回报

游戏的源头是 Millet 在 2015 年一次 Game Jam 上演示 Unity 着色器工具时做的景观。改变参数就能改变世界，这个演示逐渐变成探索游戏。作者想保留两层乐趣：初次拨动旋钮就能得到有趣的画面，熟悉机器后则能有目的地塑造地貌、寻找秘密。[原访谈关于原型与界面的问答](https://www.gamedeveloper.com/design/road-to-the-igf-titouan-millet-s-i-mu-cartographer-i-)

## 把画不出区别的参数拿掉

不同玩家若把机器置于同一组参数，看到的景观也相同。早期版本开放的细节值更多，Millet 在迭代时发现，有些数值改变后产生的画面差异太不明显。他希望每个保留下来的控件都能在地图上产生具体可见的影响。如果连续调两个旋钮却无法知道是哪一个带来变化，玩家就很难把偶然的好图变成可重复的发现。[作者谈地貌、配色与参数取舍](https://www.gamedeveloper.com/design/road-to-the-igf-titouan-millet-s-i-mu-cartographer-i-)

## 给玩家一张目标地貌，再把旋钮归零

先让人自由探索，再展示他刚才做出的某种地貌，请他大致重现。记录玩家能否指出哪个旋钮控制了哪一类变化。想不出精确数值没有关系；如果能预料调整方向，就已经开始理解系统。再对比有无实时预览的两个版本，便能看出界面是在鼓励试验，还是仅仅让人随机试按钮。
