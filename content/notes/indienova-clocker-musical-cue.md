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

<span id="照着一段顺畅通关录像配好音乐还不够" aria-hidden="true"></span>

## 让音乐跟着父亲的脚步停下来

想象一下这样一段山路场景：在《铸时匠》的一个结局里，父亲正沿着山路走过时间的夹缝。随着他一步步往前走，身上的衣着和年龄都会发生越来越大的变化。设计上希望在他走到衰老的阶段时，人声适时响起，可现实是玩家随时可能停下脚步，或者干脆往回走。要是只对着一条顺畅通关的录像把音乐一直往前播，就很容易出现错位——父亲还停在原地，歌里却已经唱到了时间流逝。 [讲者自发的 CGDC 实录，结尾的《Clocker》案例](https://cowlevel.net/article/2070929)

<span id="把音乐要抵达的时刻写进游戏状态" aria-hidden="true"></span>

## 把音乐节点绑到游戏状态，再用三条路线验收

面对这种非线性移动带来的声画拉扯，团队和音效师做过多种尝试，最终把整首曲子切成四个部分，再按分层结构组织起来。这样做既给音乐留出了可伸缩的推进空间，也能让情绪转折与父亲状态的变化对齐。需要注意的是，讲者并没有在这段实录里公开完整的中间件配置；在实际动手时，先想清楚哪个剧情状态有资格触发人声，往往比先纠结交叉淡化时长更有帮助。 [署名实录中对四段与分层的说明](https://www.gameres.com/852633.html)



## 用三条路线验收同一段配乐


等这套结构搭好之后，可以在一段自制关卡里放一个只会发生一次的叙事时刻，分别录下三种走法的声音：匀速通过、触发前等十秒，以及跨过触发点后再折返。听第一遍时，重点检查音乐有没有突兀中断；听第二遍时，把声音和画面合在一起看，确认情绪转折有没有提前或者重复。这两张记录可能完全不同，因为这里真正要检验的，是非线性游玩里的声画关系。这段分享发生在上海 CGDC，整理项目资料时记得把大会名称保留下来。 [indienova 实录原址](https://indienova.com/indie-game-development/salt-sound-studio-lecture/)
