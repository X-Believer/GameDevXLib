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

## 一项提案卡在哪里

游戏给玩家一天时间，以联合主席的身份召集一群猫头鹰市民。你挑选成员、安排议程，可以决定何时干预跑题或抢话，也要顾及成员的疲劳、情绪及休息需求。一个熟悉的情景因此变成了有操作空间的问题：当发言者讲得很投入，另一个人却一直没机会开口，主持人是让前者继续，还是现在干预？无论哪种选择，都耗费有限的会议时间。[作者玩法说明](https://polyvale.itch.io/diem)

作者给的目标包括达成共同理解、让更多提案通过，并允许尝试要求更高的提案。作品页还透露一个具体门槛：通过至少五项提案，结束后可以开舞会，甚至自定义舞步。这个庆祝条件为玩家提供了可读的短期目标，也带来一个值得观察的张力，玩家会不会为了凑够五项而偏向容易过关的方案？原文没有声称玩家一定如此，这是可以在测试中验证的问题。[团队规则](https://polyvale.itch.io/diem)

## 换城市时，需要换多少代码

原型使用气候行动议题。团队表示，对话由 Ink 脚本处理，信念关系使用为项目制作的节点工具，目的是能把流程迁移到其他地区与议题。这种拆分很实际。主持人“给对方说话的机会”可以保留，市民持什么立场、哪个提案会使他改变态度，则属于具体情境的内容。[作者技术说明](https://polyvale.itch.io/diem)

做类似原型时，可以只替换一个议题，用两次相同的主持操作重放。若换了议题，所有角色仍在固定次序下给出相同反应，就值得检查编剧工具是否真的给人物动机留出了空间。若每次结果不同却无法从发言中解释原因，则需要补充立场变化的反馈。两个测试都围绕玩家能观察到的对话展开。

本作获得 2025 年 GGJ 与 One World or None 合办的 Citizens, Assemble! 专项活动 Best Overall 和 Best Aesthetics。本文依据主办方奖单和开发者页面，未实际主持试玩，也未取得信念编辑器源码。[专项活动与评选背景](https://globalgamejam.org/news/announcing-winners-citizens-assemble-game-jam-level-democracy) · [GGJ 获奖公告](https://www.linkedin.com/posts/global-game-jam_announcing-the-winners-of-citizens-assemble-activity-7384206003900321792-Ajj1) · [团队项目页](https://polyvale.itch.io/diem)
