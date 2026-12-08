---
title: "同一道谜题加上倒计时，玩家究竟是不会解，还是来不及想？"
subtitle: "把任务要求、时间压力、可用工具与练习经历分开观察，再决定一次失败是否真的该把剧情推向别处。"
year: "2007"
kind: "GDC 精读"
group: "GDC 2007"
categories: ["gdc","design"]
speakers: ["Ernest W. Adams"]
keywords: ["Ernest Adams","Rethinking Challenges","感知难度","时间压力","玩家学习","难度曲线","交互叙事","故事分支"]
status: "全场作者讲稿精读"
sources: [{"label":"大学存档 · 附录 Q 完整讲稿，第 166 至 185 页","url":"https://game.speldesign.uu.se/wp-content/uploads/2013/blog/Resolutions-to-Some-Problems-in-Interactive-Storytelling-Volume-2.pdf#page=168"},{"label":"讲者的 GDC 2007 场次与摘要","url":"https://www.designersnotebook.com/Lectures/lectures.htm"}]
related: ["gdc-2012-decisions","gdc-2010-social-context"]
---

一场十秒倒计时的图案拼合测试结束，两名玩家都没能过关。一人是第一次遇到这类图案，另一人一眼看出了解法，却在最后一步操作前耗尽了时间。如果后台只留下一行“本关通过率 0%”，设计师很容易给两个完全不同的卡点开出同一张修改处方。

<span id="找到难发生的那一步" aria-hidden="true"></span>
## 把十秒失败拆开：先看是没看懂、没想出，还是按不完

只看最终的通关统计，很难分辨玩家究竟是卡在读规则、找解法，还是执行解法的阶段。[作者讲稿所在的大学存档](https://game.speldesign.uu.se/wp-content/uploads/2013/blog/Resolutions-to-Some-Problems-in-Interactive-Storytelling-Volume-2.pdf#page=168) Ernest W. Adams 在 2007 年 3 月 9 日 GDC 讲演后整理了近似全文，使用大学公开存档卷二附录 Q（印刷页 166–185，对应 PDF 页 168–187），主线从难度问题一路延伸到无挑战游玩与互动故事的要求。[附录 Q 起页](https://game.speldesign.uu.se/wp-content/uploads/2013/blog/Resolutions-to-Some-Problems-in-Interactive-Storytelling-Volume-2.pdf#page=168) 作者在文中明确区分了整理稿与现场逐字记录，因此阅读时应视其为讲演后的重构文本。[讲者的场次说明](https://www.designersnotebook.com/Lectures/lectures.htm)

在 Adams 的分析框架里，任务本身需要的技能与倒计时带来的时间压力是分开考量的，而且两者还会受到系统提供的能力、玩家在本作内积累的经验，以及玩家原有经验等因素影响。哪怕让两名玩家在同一天解锁同一把新工具，他们的体感难度也未必会同步下降相同的幅度，因为有人已经从前几关学会辨认图案，有人却还在摸索工具怎么操作。讲稿中的加减关系有助于团队顺着线索排查原因，但并不能把数独和动作游戏折算成同一把难度标尺。[印刷页 167–170，六项因素](https://game.speldesign.uu.se/wp-content/uploads/2013/blog/Resolutions-to-Some-Problems-in-Interactive-Storytelling-Volume-2.pdf#page=169)

为了把卡点看得更清楚，本站设计了一种对照测试：固定谜题结构与控制方式，先关闭倒计时，记录玩家第一次看出解法的时刻以及完成最后一步的时刻；随后再用结构相当的题目恢复十秒时限，并交替两种条件的先后顺序，避免参与者都先练过不限时版本。如果玩家主要耗时在找到解法，调整教学或画面展示会更对症；如果玩家很快就能指出解法，却总是差最后一步操作，延长输入窗口往往比换一道更简单的图案更有针对性。

<span id="有些互动值得保留即使没有失败条件" aria-hidden="true"></span>
## 去掉倒计时和积分之后，哪些互动依然值得玩第二遍

讲稿中段谈到虚拟旅行、从不同视角观察同一场景，以及类似科学博物馆的展品互动，这些体验有一个共同点：玩家愿意动手，是因为想知道接下来会出现什么变化。在设计关卡时，不妨先问一句：如果把倒计时和积分都拿掉，这个动作还有没有让人想再试一次的反馈？比如在一座纸面花园里移动观察点，看原本被遮挡的景物一点点浮现。这项原创练习专门用来检验探索本身的吸引力，也很适合插在两段高强度挑战之间作为缓冲。[印刷页 171–181，无挑战游玩与观察](https://game.speldesign.uu.se/wp-content/uploads/2013/blog/Resolutions-to-Some-Problems-in-Interactive-Storytelling-Volume-2.pdf#page=173)

做这类测试时，有时同一名玩家的第二次尝试会显得更轻松，因为他已经摸清了第一条规则，或者已经练熟了输入手感，所以测试记录里应当写明每个人分别玩过哪些版本。如果想观察没有失败惩罚时装置是否依然能引起探索兴趣，也可以先让部分新手直接遇到那个装置，避免他们只把它当成会扣分的机关。

<span id="技巧失败和有意选择适合承担不同的剧情后果" aria-hidden="true"></span>
## 剧情分歧怎么定：靠操作失误触发，还是靠有意选择

讲稿后段对比了两种不同的分支逻辑。如果是表现分支，熟练玩家想看到另一条结果，有时反而得故意失手；如果是选择分支，玩家可以主动表达倾向，前提是他们有机会看清哪一种行为会带来后果。举个例子，当任务围绕“我愿意把最后一张车票留给谁”展开时，如果把决定藏在一次卡时间的按键里，玩家可能只会觉得自己手慢按晚了。设计时最好先写清楚希望玩家如何理解下一幕，再决定分支究竟该考验操作技巧、承载明确选择，还是让剧情按原样推进。[印刷页 182–185，挑战、选择和需求](https://game.speldesign.uu.se/wp-content/uploads/2013/blog/Resolutions-to-Some-Problems-in-Interactive-Storytelling-Volume-2.pdf#page=184)
