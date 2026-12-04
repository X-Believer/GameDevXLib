---
title: "《奇异园艺》的图鉴画到哪一步，才刚好够人辨认植物？"
subtitle: "程序员 Rob Donkin 和画师 John Donkin 反复调过叶形、花朵和说明文字，让玩家能在货架上的候选植物之间说出区别。"
kind: "开发者访谈"
group: "Game Developer · Road to the IGF"
year: "2022"
categories: ["industry","design"]
sourceAuthors: ["Joel Couture"]
interviewees: ["Rob Donkin"]
keywords: "Strange Horticulture 奇异园艺 Bad Viking 鉴别 植物 图鉴 线索 谜题 观察"
status: "IGF 系列原创访谈专题研读 · 鉴别、图鉴与细察工具"
sources: [{"label":"Rob Donkin · identification system / encyclopedia and clue systems","url":"https://www.gamedeveloper.com/design/finding-right-plant-job-strange-horticulture","interview":{"format":"公开文字访谈","guest":"Rob Donkin"}}]
---

## 一本现实图鉴，放到小货架上可能就太好用了

你在一间卖稀有植物的小店替顾客找东西。顾客给出需要，玩家要从货架上拿起几株候选，翻图鉴，观察叶缘、花或者其他能够描述的特征。假设两株都有弯叶，图鉴只画了其中一朵花，接下来就得把注意力转向这项可以排除另一个答案的信息。

在野外辨认植物，候选种类很多，因此图鉴需要给足图文。Rob Donkin 指出，游戏货架上的候选很少，若每个词条都把外观画全，任务就只剩找一张一模一样的图。团队让有效特征在不同题里变化：有时靠草图，有时靠叶片卷曲的文字，有时得细察气味和触感。[植物鉴别与图鉴设计问答](https://www.gamedeveloper.com/design/finding-right-plant-job-strange-horticulture)

## 有效线索要跟其他候选放在一起看

开发者画完植物、写好词条和局部草图，会把它们摆进同一间店里试玩。有时需要让两株的叶片更像，让玩家借着花朵区别它们；有时只需改掉另一株太容易认出的样子。外部试玩还帮两位色觉有差异的制作者发现，文字说的颜色和画出来的并不总是一回事。 [Rob Donkin 谈具体返工](https://www.gamedeveloper.com/design/finding-right-plant-job-strange-horticulture)

## 给每次指认补上排除理由

做四株虚构植物，写一条客户请求，并让玩家指出为什么选这株、为什么排除最相似的另一株。第二轮保留谜底，只交换两张草图留下的部位。若选择率没变，但玩家已从认图变成用两个线索交叉排除，说明这次迭代确实改变了思考方式。再把画面转为灰度，检查关键区别是否仍有其他可用的表述。
