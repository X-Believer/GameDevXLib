---
title: "如何在没有分数与敌人时，判断玩家听懂了一个音乐玩具？"
subtitle: "从 GDC 2005 的《电子浮游生物》现场演示，追到《任天堂明星大乱斗》的早期试玩，再给一个无计分 UE 原型设计观察办法。"
kind: "GDC 精读"
group: "GDC 2005"
year: "2005"
categories: ["gdc", "design"]
keywords: ["岩田聪", "Satoru Iwata", "任天堂", "Nintendo DS", "Electroplankton", "电子浮游生物", "Super Smash Bros.", "玩法原型", "试玩观察", "交互设计"]
speakers: ["Satoru Iwata"]
status: "全场转录精读"
related: ["design-blockout-playtest", "interview-super-mario-wonder", "gdc-2020"]
sources:
  - label: "GDC · Heart of a Gamer 正式场次"
    url: "https://gdcvault.com/play/1014847/Heart-of-a"
  - label: "GDC · 完整主题演讲录像"
    url: "https://www.youtube.com/watch?v=RMrj8gdUfCU"
  - label: "Nintendo World Report · 同年以新闻稿刊载的官方文字稿"
    url: "https://www.nintendoworldreport.com/pr/10378/satoru-iwata-gdc-keynote-transcription"
  - label: "对应同场录像的完整机器转录"
    url: "https://dklassic.github.io/GDC-transcript/?v=RMrj8gdUfCU"
---

假设有两名试玩者同时面对同一个没有计分板、也没有失败判定的互动原型：第一位不断在画面边缘寻找分数栏或通关条件，第二位则反复把屏幕上的发声体拖来拖去，侧耳倾听音色的细微变化。如果这是你的早期测试现场，下一版应该立刻加上计分系统，还是先按兵不动？

要回答这个问题，我们可以回看岩田聪在 2005 年游戏开发者大会（GDC）上的主题演讲《Heart of a Gamer》。在谈到任天堂 DS 的探索方向时，现场由翻译 Bill Trinen 登台演示了尚未正式发售的音乐软件《Electroplankton》（浮游生物）。 [GDC 场次](https://gdcvault.com/play/1014847/Heart-of-a) · [现场演示 46:32](https://www.youtube.com/watch?v=RMrj8gdUfCU&t=2792s)

<figure class="archive-photo">
  <img src="../../labs/archive-photos/gdc-2005-entrance.webp" width="640" height="480" loading="lazy" decoding="async" alt="2005 年 GDC 会场入口">
  <figcaption>2005 年大会会场入口，当年岩田聪在大会发表主题演讲。<br>Mike Rowehl · CC BY-SA 2.0 · 按比例缩放并转为 WebP<br><a href="https://commons.wikimedia.org/wiki/File:Game_Developers_Conference_2005_entrance.jpeg">原始照片</a> · <a href="https://creativecommons.org/licenses/by-sa/2.0/">许可条款</a></figcaption>
</figure>

<span id="先看玩家有没有形成第二个意图" aria-hidden="true"></span>
## 区分首次尝试与第二次主动调整

在演示《电子浮游生物》的一个模式时，Trinen 先用触控笔在屏幕上放置生物，接着把其中一个生物拖到新位置，改变了它发出的声音。观察试玩者时，这两个动作需要拆开来看：第一下触碰可能只是随手尝试，而第二次主动移动同一个对象，则可能意味着玩家对刚才听到的声音变化产生了进一步的想法。岩田回忆，当时有的试玩者在寻找分数或敌人，另一些人愿意继续操作，但他并未给出两类人的具体比例，也没有说过那些找分数的人都已经听懂了位置与声音之间的对应关系。[移动与音符 47:04](https://www.youtube.com/watch?v=RMrj8gdUfCU&t=2824s) · [试玩者的反应 50:32](https://www.youtube.com/watch?v=RMrj8gdUfCU&t=3032s)

基于这段演示，本站从设计分析的角度认为，“我不知道该做什么”背后至少有两种需要分开排查的情况。如果玩家已经听出了声音变化，只是想知道要完成什么目标，可以让他试着做出一段自己喜欢的声音，观察他是否愿意保留或修改；如果玩家始终没有察觉自己的拖动影响了声音，则应优先检查输入动作与声音反馈能否清晰对应，例如单独突出被选中对象的声音。如果在同一版原型中同时给这两种情况加上任务箭头，反而会把两类问题混在一起。

<span id="四个-i-拆开来看一个好点子也可能难以上手" aria-hidden="true"></span>
## 拆解四个维度，看清规则先验的差异

在展示 DS 的过程中，岩田提出了四个审视维度：新意、操作直觉、吸引人留下的理由以及交互方式。把这四个维度放进这个音乐玩具里，对应的是四个彼此独立的问题：玩家能否用它表达以前难以表达的内容？第一次拖动时能否预测声音会如何变化？已经理解规则的人是否愿意再修改一次？如果换一种输入装置，手势与结果之间是否依然对应？让同一位试玩者分别回答这四个问题，就能保留像“觉得很新鲜、没听懂映射关系、但愿意再试一次”这样对下一轮迭代有参考价值的组合反馈。[岩田解释四项标准 25:02](https://www.youtube.com/watch?v=RMrj8gdUfCU&t=1502s)

同一场演讲中的另一个演示提供了对照。在演示《马力欧卡丁车 DS》前，Trinen 先向台上的参加者说明了基本操作；比赛进行时，他又解释了局部地图与全图分别能看到什么信息。对于熟悉赛车游戏的玩家而言，既有的比赛目标让他们可以把注意力集中在新的界面信息上，而《电子浮游生物》缺少这种规则先验。因此，在邀请资深玩家评审新手引导时，值得先确认他们在进入试玩前已经掌握了哪些规则。[现场说明按键 29:01](https://www.youtube.com/watch?v=RMrj8gdUfCU&t=1741s) · [双屏地图 30:38](https://www.youtube.com/watch?v=RMrj8gdUfCU&t=1838s)

<span id="一句话企划和一局试玩会给出不同证据" aria-hidden="true"></span>
## 企划书与最小可玩原型的验证边界

回忆初代《任天堂明星大乱斗》的立项过程时，岩田提到，把玩家熟悉的角色放进格斗游戏的提案曾让一些人有所保留。直到试玩者真正拿起控制器，几个人笑起来并开始彼此喊话，局面才发生转折。这段经历说明，如果你想验证的体验发生在两名玩家之间，只交出一份角色名单无法回答问题，做出一轮包含输入、反馈且能让对手作出回应的对局，才有机会观察到这种互动。当然，笑声本身仍需结合上下文判断，玩家可能只是在调侃操作失误，也可能已经准备调整下一招的打法。[初代企划的质疑 56:43](https://www.youtube.com/watch?v=RMrj8gdUfCU&t=3403s) · [岩田回忆试玩 58:04](https://www.youtube.com/watch?v=RMrj8gdUfCU&t=3484s)

把这段回忆与他早年在计算器上制作棒球游戏的经历放在一起，可以为原型设计提供一个评估思路。当年那个计算器原型只显示数字，但他依然记得朋友们围在一起游玩的情景。在为新项目寻找最小可玩版本时，可以先写下你希望亲眼看见的玩家行为，再据此决定需要投入多少画面、规则或联网功能。[计算器原型 02:51](https://www.youtube.com/watch?v=RMrj8gdUfCU&t=171s)

<span id="ue-灰盒练习一张桌子与三个发声体" aria-hidden="true"></span>
## 虚幻引擎灰盒观察方案：一张桌子与三个发声体

基于上述思路，本站拟定了一套尚无参与者数据的试玩观察方案：在同一个桌面场景中放置三个可拖动对象，每个对象横向移动时改变音高，松手后继续循环发声。邀请熟悉音游和很少接触音游的参与者各自自由操作，主持人暂不提示“创作一段音乐”，也不显示分数。测试中记录每次输入的对象、位置、声音变化，以及玩家第二次主动修改同一个对象之前发生了什么；操作结束后，再请参与者预测下一次移动方向与音高变化的对应关系。单凭两次点中同一物体不能证明玩家理解了因果，让其预测变化可以提供第二份证据。

| 观察到的情形 | 下一轮只改变一项 | 可以验证的问题 |
| --- | --- | --- |
| 玩家反复扫过屏幕，无法预测拖动方向与音高的关系 | 拖动时只突出当前对象的音，松手恢复合奏 | 整体声部是否掩盖了单次操作的反馈？ |
| 玩家能预测变化，听一会儿就主动寻找分数 | 提供一小段可模仿、可放弃的旋律 | 暂时给一个目标后，玩家是否开始主动改动它？ |
| 玩家愿意继续改动，也能解释想听见什么 | 让他保留当前摆法，再从一个不同摆法出发 | 他是想复现一个具体结果，还是想接着探索？ |

如果原型的目标是吸引陌生玩家，在记录与分析数据时需要保留每位参与者原本的游戏与音乐经验，并分别比较他们第一次听懂规则、第一次有意修改以及最终选择离开的时间点。

**材料范围**
本文通读了 GDC 完整录像对应的 756 条英语机器字幕，并与 2005 年公开的官方文字稿进行了核对。录像中岩田在约 1:00:01 完成致谢，字幕还收录了随后的台下短声；官方文字稿将几段现场操作简记为演示，文中关于触控笔与赛车操作的细节依据录像转录中 Trinen 的口述整理。[官方文字稿](https://www.nintendoworldreport.com/pr/10378/satoru-iwata-gdc-keynote-transcription) · [英语时间轨](https://dklassic.github.io/GDC-transcript/?v=RMrj8gdUfCU)
