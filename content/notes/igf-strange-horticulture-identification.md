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

在《奇异园艺》里，你在一间经营稀有植物的小店里替顾客寻找药草。面对顾客提出的需求，玩家需要从货架上挑选几株候选植物，翻开图鉴，逐一比对它们的叶缘、花朵以及其他可被文字描述的细节。假设摆在面前的两株植物都有着弯曲的叶片，而图鉴里偏偏只画了其中一株的花朵，那么这朵花就成了排除另一个干扰项的关键切入点。

<span id="一本现实图鉴放到小货架上可能就太好用了" aria-hidden="true"></span>

## 为什么不在图鉴里画全整株植物？

现实世界中的野外植物辨认面对的是极其庞大的物种库，图鉴必须提供详尽的图文信息才能支撑检索。然而在游戏里，情况恰恰相反。Rob Donkin 指出，由于游戏货架上的候选植物数量很少，如果图鉴的每个词条都将植物外观完整画出来，整个辨认任务就会退化成单纯的“找出一张一模一样的图”。为了避免这种机械匹配，开发团队刻意让每道谜题里的有效线索不断变化：有时需要依靠局部草图，有时要阅读关于叶片卷曲程度的文字描述，有时则必须仔细体察植物的气味与触感。[植物鉴别与图鉴设计问答](https://www.gamedeveloper.com/design/finding-right-plant-job-strange-horticulture)

<span id="有效线索要跟其他候选放在一起看" aria-hidden="true"></span>

## 放进同一座货架里校准辨识度

当开发者完成植物立绘、局部草图以及图鉴词条的撰写后，他们会把这些素材全部摆进同一间店铺里进行实际试玩。在上下文的比对中，调整往往围绕着候选组之间的关系展开：开发者有时会故意把两株植物的叶片改得更加相似，转而把图鉴草图的重点放在花朵上，从而引导玩家去观察另一项特征；有时则只需修改掉另一株干扰植物身上过于显眼的特征，就能改变整道谜题的推理路径。此外，由于两位制作者之间存在色觉差异，外部试玩反馈也帮他们及时发现并修正了图鉴文字描述的颜色与实际美术绘制并不总是一致的问题。 [Rob Donkin 谈具体返工](https://www.gamedeveloper.com/design/finding-right-plant-job-strange-horticulture)

<span id="给每次指认补上排除理由" aria-hidden="true"></span>

## 给原型测试补上“排除理由”与灰度检查

在设计类似植物图鉴的解谜原型时，可以尝试构造四株虚构植物并搭配一条客户请求，在测试中要求玩家不仅给出答案，还要明确说出为什么选择这一株、以及凭什么排除了最相似的另一株。到了第二轮测试，保持谜底植物不变，仅交换图鉴中两张局部草图所保留的器官部位。如果最终的选对率没有发生明显变化，但玩家的解题路径已经从单纯的“按图索骥”转变为结合两个线索进行交叉排除，就说明这次迭代确实改变了玩家的思考方式。最后，不妨将测试画面转为灰度模式，借此检查原本依赖色彩区分的关键特征，是否还留有其他足够清晰的文字或形态表述。
