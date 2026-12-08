---
title: "水管开始弯曲，玩家为什么还敢跳上去？"
subtitle: "通读任天堂《超级马力欧兄弟 惊奇》四章开发者访谈，从一根管道追到声音、徽章和陌生人能提供的帮助。"
kind: "开发者访谈"
group: "开发者访谈"
year: "2023"
categories: ["design","authors"]
keywords: ["Nintendo","任天堂","Super Mario Bros. Wonder","超级马力欧兄弟 惊奇","徽章","声音设计","关卡设计","Wonder Flower","玩家残影","轻量联机","开发者访谈"]
interviewees: ["Takashi Tezuka","Shiro Mouri","Koichi Hayashida","Masanobu Sato","Koji Kondo"]
status: "访谈全文精读"
sources: [{"label":"任天堂原访第 1 章 · 变形的主题","url":"https://www.nintendo.com/au/news-and-articles/ask-the-developer-vol-11-super-mario-bros-wonder-chapter-1/"},{"label":"任天堂原访第 2 章 · 动作与声音","url":"https://www.nintendo.com/au/news-and-articles/ask-the-developer-vol-11-super-mario-bros-wonder-chapter-2/"},{"label":"任天堂原访第 3 章 · 用自己的方式通关","url":"https://www.nintendo.com/au/news-and-articles/ask-the-developer-vol-11-super-mario-bros-wonder-chapter-3/"},{"label":"任天堂原访第 4 章 · 轻松的联机联系","url":"https://www.nintendo.com/au/news-and-articles/ask-the-developer-vol-11-super-mario-bros-wonder-chapter-4/"}]
related: ["gdc-2025-jazz-platforming","gdc-2008-portal","design-blockout-playtest"]
---

横版马力欧关卡里，管道一向代表稳定的物理预期：角色可以安全落脚，踢出的龟壳撞击后会折返。当管道在关卡中突然开始扭动，老玩家最先需要确认的，往往是脚下的平台是否依然安全。美术导演 Masanobu Sato 在访谈中直接指出了这层顾虑。[第 1 章，扭曲管道的原型](https://www.nintendo.com/au/news-and-articles/ask-the-developer-vol-11-super-mario-bros-wonder-chapter-1/)

本文整理自任天堂澳大利亚站于 2023 年 10 月 18 日与 19 日分批发布的《Ask the Developer》第 11 期官方英文译文，范围涵盖五位开发者的自我介绍至第四章结语。原文提问者代表栏目未具名，受访者包括制作人 Takashi Tezuka、导演 Shiro Mouri、游戏设计 Koichi Hayashida、美术导演 Masanobu Sato 与声音导演 Koji Kondo。[栏目与受访者介绍](https://www.nintendo.com/au/news-and-articles/ask-the-developer-vol-11-super-mario-bros-wonder-chapter-1/) · [最后一章](https://www.nintendo.com/au/news-and-articles/ask-the-developer-vol-11-super-mario-bros-wonder-chapter-4/)


## 把一条熟悉的规则变成惊喜

按 Shiro Mouri 的回忆，团队最初设想在玩家取得道具后将其传送到异世界，但 Takashi Tezuka 反问，能否让玩家所在的关卡原地发生变化。随后 Koichi Hayashida 补充，团队将“会弯曲的管道”做成了可玩原型。两种实现路径的工作量都可能相当可观，但抛给玩家的认知课题截然不同：传送后玩家会自然地重新审视陌生环境，而原地异变则迫使玩家在熟悉空间里重新评估刚刚站立过的位置。[第 1 章，传送提案与原地变化](https://www.nintendo.com/au/news-and-articles/ask-the-developer-vol-11-super-mario-bros-wonder-chapter-1/)

这解释了“惊奇花”这类明确触发物在关卡设计中的作用。假设关卡中同时存在外观完全一致的静止管道与移动管道，玩家在首次踩空摔落后，学到的很可能是对所有管道产生怀疑。为环境异变提供清晰可见、可听的启动信号，才能让玩家把异常行为准确归因于当前触发的事件。在访谈中，Masanobu Sato 阐述了对应的视觉表现处理，Koji Kondo 则说明了环境声与音效在异变前后的衔接变化。[第 1 章，惊奇效果的视听设计](https://www.nintendo.com/au/news-and-articles/ask-the-developer-vol-11-super-mario-bros-wonder-chapter-1/)

<span id="从实际游玩的那个角度判断动作" aria-hidden="true"></span>
## 从实际游玩的视角校准动作与音效

面对角色表情丰富度是否受电影影响的提问，Masanobu Sato 明确表示，开发期间团队并不了解电影内容，所有表现力设计都服务于横版游玩的实际镜头视角。以角色鼻子为例，当鼻子朝向移动方向伸出时，侧面剪影虽然清晰，却会遮挡面部表情；团队因此依据游玩相机角度调整了角色姿势，若换到其他角度观察，面部甚至会显得变形。Koji Kondo 负责的音频侧也进行了同类校准：由于角色钻入管道前新增了预备动作，过去在按键瞬间直接触发的入管音效必须重新对齐动作节奏。[第 2 章，马力欧的朝向及入管声音](https://www.nintendo.com/au/news-and-articles/ask-the-developer-vol-11-super-mario-bros-wonder-chapter-2/)

在日常项目评审中，我们可以借用“三帧画面法”排查此类视听不同步问题：遮住屏幕上的输入提示，邀请另一位成员分别指出哪一帧体现了清晰的角色意图、哪一帧动作正式发生，以及哪一帧允许安全衔接下一次输入。这三个时间点在时间轴上可能彼此分离；若动画正传达“准备入管”，音效却已播报“进入完成”，单独检查画面或单独试听音频都容易漏掉这一断层。

<span id="玩家卡住时还有什么能自己决定" aria-hidden="true"></span>
## 玩家卡住时，保留自主选择的余地

Takashi Tezuka 分享了开发《Super Mario Run》时遇到的一次挫败：一位同事希望体验后续关卡，却在开篇的连续跳跃处屡屡失足。针对这类卡关困境，Koichi Hayashida 介绍了《超级马力欧兄弟 惊奇》中调整过关顺序与获取“惊奇种子”的多元路径；Shiro Mouri 则讲述了徽章机制——玩家不必更换喜欢的角色，只需通过佩戴不同徽章即可改变动作特性。防止落坑的容错援助与强制持续奔跑的高难度挑战之所以能共存于同一系统，是因为两者都直接作用于玩家在当前路线上的操作方式。[第 3 章，通关顺序、种子与徽章](https://www.nintendo.com/au/news-and-articles/ask-the-developer-vol-11-super-mario-bros-wonder-chapter-3/)

评估这类设计时，“能否继续推进”与“是否愿意以更高难度重玩”应当分开审视。提供一次性的低难度选项仅能解决前者，而允许玩家自主挑选下一次重试所携带的能力，则能直观反映出他们愿意针对哪项动作进行练习。同时需注意该方案的边界：Shiro Mouri 提及的能力均经过原型阶段严格筛选，且游戏保留了 Yoshi 与 Nabbit 的固有特性；若将所有参数拆解为可随意调节的数值滑条，反而会给玩家制造新的决策负担。[第 3 章，实时调整难度的提案与实际选择](https://www.nintendo.com/au/news-and-articles/ask-the-developer-vol-11-super-mario-bros-wonder-chapter-3/)

<span id="陌生人进房间后能替我做什么" aria-hidden="true"></span>
## 陌生人进入房间后，如何提供低成本援助

Shiro Mouri 将线上残影与本地多人划分为两种截然不同的互动关系。线上匹配在单人游玩时于后台静默进行，偶遇的玩家既能互致问候、分享备用道具或实施救援，又能各自保持原本的推关节奏；本地同屏则允许同伴骑乘在 Yoshi 背上，双方需要共同商议徽章搭配并承担共享生命限制。前者让陌生人的出现转化为低心理成本的互助契机，后者则为同处一室的玩家创造了实时沟通与协作的空间。[第 4 章，在线残影与本地合作](https://www.nintendo.com/au/news-and-articles/ask-the-developer-vol-11-super-mario-bros-wonder-chapter-4/)

访谈内容主要呈现了团队的设计意图与内部观察，并未披露正式的玩家留存数据或底层在线同步协议细节。若想评估类似机制是否契合自身项目，不妨先验证一个更基础的指标：当其他玩家加入当前会话后，单人原本能够独立完成的核心动作是否依然不受干扰地成立。

<span id="ue-灰盒练习" aria-hidden="true"></span>
## 虚幻引擎灰盒对照练习

为了验证视听预告对规则理解的实际影响，本站设计了一项横版灰盒测试：在测试房内同时布置固定踏板与活动踏板，当玩家步入触发区一秒后，A、B 两个版本的踏板均沿相同轨道启动移动。A 版在触发后的一秒延迟内保持静默，B 版则在同等时间窗口内加入清晰的视听预告。让两组首次接触该关卡的试玩者分别体验不同版本，记录其首次踩空的具体位置，并要求他们指出触发变化的物体——单纯观察通关率提升，不足以证明玩家真正理解了关卡规则。

紧接着可开展第二轮独立援助测试：将两名试玩者置于同一测试房，允许同伴在主控玩家失足后提供一次返回平台的救援机会。测试过程中需重点记录三项指标：玩家是否主动使用救援、获救后能否独立完成紧随其后的跳跃，以及在单独重试时能否准确复述此前失误的原因。通过这组对照，研发团队能够清晰分辨援助机制究竟是帮玩家省去了重复跑图的机械劳动，还是直接跳过了本应掌握的核心操作。
