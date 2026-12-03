---
title: "《铸时匠》的父亲还没走到变老的地方，配乐怎样等他？"
subtitle: "一罐盐在上海 CGDC 的演讲里拆开了一个声音设计难题：同一首曲子既要跟得上剧情，也要容得下玩家停步和折返。"
kind: "行业报道"
group: "indienova · 中文开发者演讲"
year: "2019"
categories: ["industry","design"]
sourceAuthors: ["一罐盐（Salt Sound Studio）"]
keywords: "铸时匠 Clocker 一罐盐 游戏音频 互动配乐 切分 分层 叙事触发 CGDC"
status: "作者演讲文字实录专题研读 · CGDC 2019《铸时匠》案例"
sources: [{"label":"一罐盐本人在奶牛关发布的 CGDC 演讲实录","url":"https://cowlevel.net/article/2070929"},{"label":"GameRes 游资网刊载实录 · 署名 Salt Sound Studio，文末标出 indienova 原址","url":"https://www.gameres.com/852633.html"},{"label":"indienova · 一罐盐演讲的原始文章地址","url":"https://indienova.com/indie-game-development/salt-sound-studio-lecture/"}]
---

## 照着一段顺畅通关录像配好音乐，还不够

在《铸时匠》的一个结局里，父亲穿越时间的夹缝，走过山头，衣着和年龄随行程变化。一罐盐希望带有明确情绪的人声在父亲衰老时出现。但玩家可以停步或折返。若从进场起一直线性播放，父亲可能仍然年轻，歌已经提前唱到了时间流逝。[讲者自发的 CGDC 实录，结尾的《Clocker》案例](https://cowlevel.net/article/2070929)

## 把音乐要抵达的时刻写进游戏状态

团队和音效师做过多种尝试，最终将整首曲子切成四部分，再分层组织。这个办法给音乐留出可伸缩的路程，同时能让情绪转折对应父亲状态的变化。讲者并没有在这段实录公开完整的中间件配置；实作时先决定哪个剧情状态有资格触发人声，比先选交叉淡化时长更有帮助。[署名实录中对四段与分层的说明](https://www.gameres.com/852633.html)

## 用三条路线验收同一段配乐

在一段自制关卡中放置一个只会发生一次的叙事时刻，分别录下匀速通过、触发前等十秒和跨过触发点后折返的声音。第一遍只听音乐有没有突兀中断，第二遍结合画面检查情绪转折有没有提前或重复；两张记录可能完全不同。这里关注的是非线性游玩的声画关系，现场发生在上海 CGDC，项目资料里应保留这个大会名。[indienova 实录原址](https://indienova.com/indie-game-development/salt-sound-studio-lecture/)
