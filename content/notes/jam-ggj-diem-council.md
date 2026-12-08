---
title: "《Diem》把主持会议做成游戏，主持人究竟能操作什么？"
subtitle: "议程安排、打断发言、茶歇和提案强度，让公民大会的结果能够追溯到玩家的主持方式。"
kind: "Jam 作品分析"
group: "GGJ × One World or None · Citizens, Assemble!"
year: "2025"
categories: ["jams","design"]
sourceAuthors: ["Polyvale Studios","Aric McBay","Leslie McBay","Winnie Liu"]
keywords: "Diem 主持人 群体决策 会议 Ink 叙事系统 议程"
status: "作者材料与评选记录对读"
sources: [{"label":"团队规则与工具说明","url":"https://polyvale.itch.io/diem"},{"label":"GGJ 主办方奖单","url":"https://www.linkedin.com/posts/global-game-jam_announcing-the-winners-of-citizens-assemble-activity-7384206003900321792-Ajj1"},{"label":"主办方活动说明","url":"https://globalgamejam.org/news/announcing-winners-citizens-assemble-game-jam-level-democracy"}]
---

<span id="一项提案卡在哪里" aria-hidden="true"></span>

## 在有限的会议时间里做取舍

会议室内，一位猫头鹰市民正全神贯注地发表看法，另一位市民却自始至终没能插上话。此时坐在联合主席位置上的玩家需要立刻做出判断：是让眼前的发言者继续讲完，还是现在就介入打断？在《Diem》中，玩家拥有一天的游戏内时间来召集这群市民。除了决定何时干预跑题或抢话，主持人还需要挑选参会成员、安排议程，并时刻顾及大家的疲劳程度、情绪状态以及休息需求。无论玩家选择放任还是干预，都会实实在在地消耗有限的会议时间，原本抽象的会议协调因此变成了具体的资源取舍。[作者玩法说明](https://polyvale.itch.io/diem)

开发者为这场议事设定了多重目标：在达成共同理解的基础上让更多提案获得通过，同时也允许玩家去挑战那些要求更高的提案。根据作品页面的说明，游戏设定了一个具体的庆祝门槛——只要能通过至少五项提案，会议结束后就能举办舞会，玩家甚至可以自定义舞步。这个明确的短期目标在设计上留出了一个值得通过测试去验证的张力：玩家在实战中究竟会不会为了凑够五项的及格线，而刻意挑选那些更容易过关的方案？原资料并未断定玩家一定会采取这种策略，但这确实为后续的玩法观察提供了切入点。[团队规则](https://polyvale.itch.io/diem)

<span id="换城市时需要换多少代码" aria-hidden="true"></span>

## 剥离通用主持动作与本地议题内容

《Diem》的原型围绕气候行动议题展开，但开发团队在底层架构上做了模块化的考量。按照团队的介绍，游戏中的具体对话由 Ink 脚本驱动，而市民之间的信念关系则交由专门为该项目制作的节点工具处理，其设计意图是让整套议事流程能够顺利迁移到其他地区与不同议题。这种技术拆分在工程上非常务实：像主持人“给对方说话的机会”这类基础交互动作属于通用流程，在更换场景时可以完整保留；至于市民具体持有何种立场、哪一项提案能够说服他改变态度，则作为可替换的本地内容单独配置。[作者技术说明](https://polyvale.itch.io/diem)

在开发同类型的模拟原型时，团队可以尝试一种对照测试：仅替换议程中的单个议题，随后用两组完全相同的主持操作进行重放。如果在更换议题后，所有角色依然按照固定的次序给出毫无二致的反应，开发者就值得优先检查编剧工具是否为人物的独立动机留出了足够的空间；反之，如果每次重放的结果各不相同，玩家却无法从角色的发言中理解立场转变的缘由，则需要在对话中补充更清晰的立场变化反馈。这两项排查都紧扣玩家在界面上能直接观察到的对话表现。

需要说明的是，本文的分析完全依据主办方公布的获奖名单以及开发者页面信息，本站并未实际主持过一局完整试玩，也未取得其信念编辑器的源代码。在 2025 年由 GGJ 与 One World or None 联合举办的 Citizens, Assemble! 专项活动中，《Diem》拿下了 Best Overall（最佳综合奖）和 Best Aesthetics（最佳美学奖）两项荣誉。[专项活动与评选背景](https://globalgamejam.org/news/announcing-winners-citizens-assemble-game-jam-level-democracy) · [GGJ 获奖公告](https://www.linkedin.com/posts/global-game-jam_announcing-the-winners-of-citizens-assemble-activity-7384206003900321792-Ajj1) · [团队项目页](https://polyvale.itch.io/diem)
