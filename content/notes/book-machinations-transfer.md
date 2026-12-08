---
title: "缺一枚铆钉时，制作按钮该不该收走两块木板？"
subtitle: "用《Game Mechanics》第五章公开节选中的资源流和激活规则，把一次失败扣料定位到具体的一步。"
kind: "章节研读"
group: "Game Mechanics: Advanced Game Design · 第五章"
categories: ["books","design"]
sourceAuthors: ["Ernest Adams","Joris Dormans"]
keywords: ["Machinations","资源池","制作系统","pull all or none","预留材料","状态连接","游戏机制"]
status: "出版社第五章节选研读"
sources: [{"label":"Pearson / Peachpit · 第五章节选，第 79–96 页","url":"https://ptgmedia.pearsoncmg.com/imprint_downloads/peachpit/peachpit/samplechapters/0321820274/0321820274_gamemechanics_ch05section.pdf"},{"label":"出版社目录与版本，ISBN 9780321820273","url":"https://www.peachpit.com/store/game-mechanics-advanced-game-design-9780321820273"}]
related: ["book-internal-economy"]
---

你带着两块木板走到木工台前，身上却没有铆钉。按下制作按钮后，箱子没有做出来，背包里的两块木板却凭空少了。遇到这种事，先看配方规则属于哪一类：如果配方允许先预留材料，界面就必须把木板去了哪里交待清楚；如果配方规定必须凑齐整份材料才能启动，那就得顺着执行链条查出是谁在检查铆钉通过前把木板扣掉了。

本文依据英文版《Game Mechanics: Advanced Game Design》第五章 Machinations 的出版社节选，印刷页 79–96，节选范围到转换器说明为止。下文提到的工作台、库存数字以及测试步骤均为本站整理的示例。[第五章公开 PDF](https://ptgmedia.pearsoncmg.com/imprint_downloads/peachpit/peachpit/samplechapters/0321820274/0321820274_gamemechanics_ch05section.pdf) · [全书目录](https://www.peachpit.com/store/game-mechanics-advanced-game-design-9780321820273)

<span id="库存在哪里这次由谁移动它" aria-hidden="true"></span>
## 拆解库存、连接与触发时机

在 Machinations 模型里，资源池用来记录持有量，资源连接用来规定单次最多可以转移多少数量。把两个节点连起来，只说明材料具备了流动的可能；实际是否发生转移，还要看节点何时触发，以及由哪一侧发起推送或拉取。例如，玩家按一次按钮可以触发节点单次动作，而工厂节点也可能在每个时间步自动尝试拉取材料。做灰盒验证时把“能不能流”和“何时、由谁触发”拆开，很快就能把两类问题区分开：站在工作台旁却每秒都在掉木板，和点击一次却少扣了一枚材料，往往源自不同的逻辑错误。[印刷页 83–86，资源连接与激活行为](https://ptgmedia.pearsoncmg.com/imprint_downloads/peachpit/peachpit/samplechapters/0321820274/0321820274_gamemechanics_ch05section.pdf#page=5)

<span id="一个失败输入把两种实现区分开" aria-hidden="true"></span>
## 用一次失败尝试区分拉取与扣料行为

在拉取规则的讨论中，节点既可以尽可能取走当前可用的输入，也可以要求本次激活所需的全部输入齐备后才动手，否则一件都不取。把两块木板和一枚铆钉写成同一个制作节点的两条输入连线。如果设计承诺点击一次只会立即产出完整箱子，那么在缺少铆钉的测试里，结果应当非常明确：木板仍为 2，铆钉仍为 0，成品箱子仍为 0。随后补进一枚铆钉再按一次制作，预期结果则变为木板 0、铆钉 0、成品箱子 1。先测失败再测成功，还能顺便揪出上一次失败尝试意外残留的扣料状态。[印刷页 86，输入不足时的两种处理](https://ptgmedia.pearsoncmg.com/imprint_downloads/peachpit/peachpit/samplechapters/0321820274/0321820274_gamemechanics_ch05section.pdf#page=8)

如果游戏玩法允许玩家先交出木板、把半成品留在工位上，建模方式也随之变化。这时可以在图上再画一个“已经交给本订单”的资源池，让玩家和开发者一眼看出当前还缺哪种材料。当玩家中途取消订单时，不妨问问团队成员木板应该退回哪里；如果三个人给出三种不同答案，这张图就已经帮你挑出一条还没写进规则的设计盲区。

<span id="按钮变灰与材料扣除谁负责哪个决定" aria-hidden="true"></span>
## 把按钮可用状态和结算扣料分开判断

界面可以根据当前库存来决定制作按钮是否可点，但工作台本身仍需要独立的执行条件。我们可以用两份订单做一次纸面推演：两份订单各自检查库存时都看到了同一枚铆钉，随后按顺序依次结算，预期应当只有最先执行的那份订单能够完成。这个竞争情境是本站将原书模型迁移到该案例的练习，实际项目中的并发控制仍需由工程实现决定。它提醒团队把两个时间点区分清楚：界面显示“刚才看起来能做”，与结算时“现在还有足够材料”，并不是同一回事。[印刷页 92，按状态决定可否触发](https://ptgmedia.pearsoncmg.com/imprint_downloads/peachpit/peachpit/samplechapters/0321820274/0321820274_gamemechanics_ch05section.pdf#page=14)
