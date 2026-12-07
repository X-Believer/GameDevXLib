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

打开《Mu Cartographer》时，屏幕上没有文字说明，也没有标出用途的按钮，只有一台布满神秘符号的未知仪器。玩家甚至无需先弄懂这些零件的含义，随手拨动几个旋钮，眼前的地形就会立刻剧烈起伏并重塑出奇异的地貌。

<span id="一台好玩的机器第一次摸它也该有回报" aria-hidden="true"></span>

## 初次拨动旋钮就能得到回报

这款作品最初并不是一个完整的探索游戏，而是开发者 Millet 在 2015 年一次 Game Jam 上演示 Unity 着色器工具时顺手捏出的地形景观。当时他发现，只要改变几个参数就能直接重塑整个世界，这个技术演示随后才逐渐演变成一款游戏。在设计这台外星机器时，Millet 刻意保留了两层体验：即使玩家第一次盲目拨动旋钮，也能立刻生成足够有趣的视觉画面；而当玩家逐渐熟悉这台机器后，又可以有目的地控制地貌走向、去寻找隐藏在地形里的秘密。[原访谈关于原型与界面的问答](https://www.gamedeveloper.com/design/road-to-the-igf-titouan-millet-s-i-mu-cartographer-i-)

<span id="把画不出区别的参数拿掉" aria-hidden="true"></span>

## 删掉画不出视觉差异的参数

要让玩家在没有说明书的情况下建立操作直觉，机器的输入与画面反馈之间必须存在确定且可见的因果关系。无论由哪位玩家操作，只要将机器拨到同一组参数，屏幕上生成的景观就是完全相同的。Millet 在早期版本中其实向玩家开放了更多的细节数值，但在实际迭代测试时，他发现有些参数改动后产生的画面变化过于微弱，肉眼很难分辨。于是他裁掉了这些冗余的控件，只保留那些能在地图上引发明显视觉改变的参数。如果玩家先后调节了两个旋钮，却根本看不出究竟是哪一个带来了变化，就很难把偶然撞见的好看地形变成可以主动复现的发现。[作者谈地貌、配色与参数取舍](https://www.gamedeveloper.com/design/road-to-the-igf-titouan-millet-s-i-mu-cartographer-i-)

<span id="给玩家一张目标地貌再把旋钮归零" aria-hidden="true"></span>

## 归零测试：验证玩家是否摸透了机器

在评估玩家是否真正理解这台仪器的交互逻辑时，本站提议可以设计一组简单的对照观察。先让一位玩家自由探索并操作机器，从他生成的作品中留下一张地貌截图，随后将所有旋钮全部归零，请他照着那张目标截图把地形大致还原出来。在尝试还原的过程中，当他发现屏幕上的山脊朝着相反的方向倾斜时，如果他能立刻判断出该去拧哪一个旋钮、又该往哪一边拧，就说明他已经摸到了这台机器的脾气。如果再换一组测试者，在关闭实时画面预览的条件下重复同样的还原任务，就可以直观对比出连续的实时视觉反馈究竟为玩家建立控件认知提供了多大的帮助。
