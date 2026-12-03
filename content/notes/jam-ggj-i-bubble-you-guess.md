---
title: "《I Bubble You Guess》只给一串圆球，怎么让朋友猜出一只鹿？"
subtitle: "从香港站的 3D 你画我猜读到 Unity 放置代码，看看每一个新泡泡怎样成为下一笔的落点。"
kind: "Jam 作品分析"
group: "Global Game Jam · 香港站"
year: "2025"
categories: ["jams","design"]
sourceAuthors: ["Jiaqi","I Bubble You Guess 团队"]
keywords: "你画我猜 空间认知 建造 射线 Unity 玩家表达 香港"
status: "作者源码与站点奖项对读"
sources: [{"label":"作者操作说明","url":"https://captainceleste.itch.io/i-bubble-you-guess"},{"label":"香港理工大学奖单","url":"https://www.polyu.edu.hk/comp/news-and-events/news/2025/0219_global-game-jam-2025/?sc_lang=en"},{"label":"作者源码 · BubbleSpawnPC.cs","url":"https://github.com/jiaqi404/I_Bubble_You_Guess/blob/6b8ba8472b6fc4b8664c168bb14668a11fdb3f3a/Assets/Scripts/Bubble/BubbleSpawnPC.cs"}]
---

## 球形既是画笔，也是限制

如果题目是“鹿”，画的人可以用两颗大球定出头和身体，把一串小球分成两束角。猜的人也许先看到一只长耳朵的动物，直到侧面露出分叉才改口。这个假想回合说明了作品对传统你画我猜的一处改动：画家给出的线索包含体积和遮挡，轮廓会随视角变化。作者规定用鼠标放泡泡、滚轮改大小、右键切换搭建和删除，并允许移动相机。香港理工大学的获奖报道列为 2025 香港站 Most Unique Concept，作者页补充了颁奖方 Kowloon & Kepler。[作者操作说明](https://captainceleste.itch.io/i-bubble-you-guess) · [主办学校记录](https://www.polyu.edu.hk/comp/news-and-events/news/2025/0219_global-game-jam-2025/?sc_lang=en)

## 让刚刚画完的一笔承受下一笔

Unity 脚本每次从相机向鼠标位置投射射线，寻找带有 `CanBuildOnThis` 的表面。如果找到，预览泡泡就停在命中点，朝向随表面法线更新。确认放置后，脚本复制预览对象，并给成品添加同样的标记。这一行决定了画家能从已有的“头”上继续长出角，而不必每一笔都贴在同一块地板上。滚轮改变的是受上下限约束的球径。上一次确认的尺寸也能成为下一颗球的起点。[指定提交的放置脚本](https://github.com/jiaqi404/I_Bubble_You_Guess/blob/6b8ba8472b6fc4b8664c168bb14668a11fdb3f3a/Assets/Scripts/Bubble/BubbleSpawnPC.cs)

删除模式会先换材质标出候选对象，确认后才缩小并移除。做立体拼接时，鼠标射线上常会经过不止一颗球。此刻预告“即将删掉哪一颗”既能减少误删，也让修改成为画图过程的一部分。[删除分支](https://github.com/jiaqi404/I_Bubble_You_Guess/blob/6b8ba8472b6fc4b8664c168bb14668a11fdb3f3a/Assets/Scripts/Bubble/BubbleSpawnPC.cs)

## 换个角度还能读出什么

可以请一名画家始终从正面完成同一个物件，然后让两位猜者分别从正面、侧面描述他们看见的线索。记下首次出现分歧的部位，再只允许画家补三颗球。这个练习能找到真正帮助辨认的形状，也能发现“从我的相机看明明很像”这样的视角依赖。本文据作者说明、公开脚本和奖单分析，未实际运行该版本，也未检验在线联机功能。
