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

设想玩家在制作台上点下一次按钮，配方要两块木板和一枚铆钉。库存里木板够，铆钉缺一个。先看界面应给出怎样的结果，再用《Game Mechanics》里的资源流图标出物品所在的库存和转移发生的时刻。

设想玩家在制作台上点下一次按钮，配方要两块木板和一枚铆钉。库存里木板够，铆钉缺一个。先看界面应给出怎样的结果，再用《Game Mechanics》里的资源流图标出物品所在的库存和转移发生的时刻。

木工台上写着“木板 × 2，铆钉 × 1”。你有两块木板，没有铆钉。按下制作后，箱子没出现，木板却不见了。可能确实有漏洞，也可能工作台已经开工、只是没有把材料预留状态显示出来。要决定该改哪里，先得说清这次点击究竟允许哪一笔资源转移。

**阅读范围。** 本文依据英文版《Game Mechanics: Advanced Game Design》第五章 *Machinations* 的出版社节选，印刷页 79–96。节选到转换器说明为止。下面的工作台、库存数字和测试步骤是本站例子。[第五章公开 PDF](https://ptgmedia.pearsoncmg.com/imprint_downloads/peachpit/peachpit/samplechapters/0321820274/0321820274_gamemechanics_ch05section.pdf) · [全书目录](https://www.peachpit.com/store/game-mechanics-advanced-game-design-9780321820273)

## 库存在哪里，这次由谁移动它？

作者用资源池记录持有量，用资源连接规定每次最多传多少。连线接通只代表可能流动，实际转移还要看节点在何时触发、通过哪一侧推送或拉取。比如玩家可以按一次按钮触发节点，也可以让工厂每个时间步自动尝试取料。做灰盒时把这两件事分开，很快就能发现“站在工作台旁竟每秒损失木板”与“点击一次少扣一枚”属于不同的错误。[印刷页 83–86，资源连接与激活行为](https://ptgmedia.pearsoncmg.com/imprint_downloads/peachpit/peachpit/samplechapters/0321820274/0321820274_gamemechanics_ch05section.pdf#page=5)

## 一个失败输入，把两种实现区分开

在作者讨论的拉取规则里，节点可以尽可能取得可用输入，也可以要求本次所需输入全部齐备，否则一件都不取。把两块木板、一枚铆钉写成同一个制作节点的两条输入。若承诺点击只会立即做出完整箱子，那么上述缺铆钉的测试，预期就很清楚：木板仍为 2、铆钉仍为 0、成品为 0。补进一枚铆钉后再按一次，预期变成 0、0、1。这个一失败一成功的顺序，也能检出上次失败意外留下的扣料状态。[印刷页 86，输入不足时的两种处理](https://ptgmedia.pearsoncmg.com/imprint_downloads/peachpit/peachpit/samplechapters/0321820274/0321820274_gamemechanics_ch05section.pdf#page=8)

另一种玩法是允许先交木板，把半成品留在工位。这时请再画一个“已经交给本订单”的资源池，立刻显示还缺哪种材料。玩家取消订单后，请他指出木板应该回到哪里。要是团队三个人给出三个答案，图已经帮你找到一条需要补写的设计规则。

## 按钮变灰与材料扣除，谁负责哪个决定？

界面可以按库存判断按钮是否可用，工作台也应该有自己的执行条件。用两份订单做纸面测试，让它们各自检查时都看到同一枚铆钉，随后依次结算。预期只有先执行的一份能完成。这个竞争情境是本站对原书模型的迁移练习，具体的并发控制要由项目实现。它提醒我们，界面显示“刚才看起来能做”和结算时“现在还有足够材料”是两个不同时间点的问题。[印刷页 92，按状态决定可否触发](https://ptgmedia.pearsoncmg.com/imprint_downloads/peachpit/peachpit/samplechapters/0321820274/0321820274_gamemechanics_ch05section.pdf#page=14)
