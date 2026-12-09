---
title: "在情境框架与变化人物之间寻找平衡：Ernest Adams 叙事设计思路精读"
subtitle: "从 Ernest Adams 的 GDC 2006 作者讲稿看《King of Dragon Pass》，把可以重用的戏剧情境与会留下变化的人物分开设计。"
year: "2006"
kind: "GDC 精读"
group: "GDC 2006"
categories: ["gdc","design"]
speakers: ["Ernest W. Adams"]
keywords: ["Ernest Adams","Interactive Stories","King of Dragon Pass","Façade","互动叙事","分支树","情境","角色扮演"]
status: "全场作者讲稿精读"
sources: [{"label":"作者网站 · A New Vision for Interactive Stories","url":"https://designersnotebook.com/Lectures/New_Vision/new_vision.htm"},{"label":"作者学术存档 · 附录 O 全文，第 146 至 162 页","url":"https://game.speldesign.uu.se/wp-content/uploads/2013/blog/Resolutions-to-Some-Problems-in-Interactive-Storytelling-Volume-2.pdf#page=148"},{"label":"GDC Vault · 2006 场次","url":"https://www.gdcvault.com/play/1013172/A-New-Vision-for-Interactive"}]
related: ["gdc-2010-social-context","gdc-2024-vincke-reactivity"]
---

在互动叙事设计中，创作者常常陷入两难：要么用严谨的脚本锁死情节走向，要么放任系统模拟导致戏剧张力涣散。Ernest Adams 在 2006 年 3 月 24 日 GDC 的演讲整理稿（后收录于大学存档附录 O，印刷页 146–162，PDF 页 148–164；作者在文中提醒，现场包含即兴发挥，该整理稿是对当时内容的近似重述）中，从“重新审视故事结构”出发，最终提出了将作者设计的情境与会变化的人物相结合的混合方案。 [作者原稿](https://designersnotebook.com/Lectures/New_Vision/new_vision.htm) · [大学存档](https://game.speldesign.uu.se/wp-content/uploads/2013/blog/Resolutions-to-Some-Problems-in-Interactive-Storytelling-Volume-2.pdf#page=148) · [GDC 场次](https://www.gdcvault.com/play/1013172/A-New-Vision-for-Interactive)

<span id="先说明玩家在扮演谁" aria-hidden="true"></span>

## 自由输入、角色边界与纯模拟的局限

自由文本输入往往容易给玩家制造一种错觉，仿佛任何天马行空的想象都能在系统中接成一段同样可信的戏剧。以 Façade 为例，自然语言交互让人能够直接开口说话，但这绝不应被误读为系统对所有突发奇想的无条件兜底。在真实的社交与角色扮演中，交互之所以成立，恰恰是因为双方都身处彼此可理解的处境与社会边界之中。比如在受邀去朋友家做客的情境里，沉默、突然的探问或是生硬地换话题，都会因为参与者当下的客主身份与关系亲疏而产生截然不同的戏剧意义。 [原稿第 152–155 页](https://game.speldesign.uu.se/wp-content/uploads/2013/blog/Resolutions-to-Some-Problems-in-Interactive-Storytelling-Volume-2.pdf#page=154)

传统的预写分支结构虽然能确保关键因果链条井然有序，却极易在扩张时把原本互不相干的场景死死捆绑在一起，造成指数级的维护噩梦。反之，如果彻底抛弃预设结构，转向纯人物反应模拟，系统或许能生成看似流畅的日常交流，却很难自动汇聚成有力道、有推进感的戏剧冲突。设想一下，如果某天“熟悉邻居的使者不在，谈判该怎么继续？”——在纯预写结构下，设计师为了应对这一变量，不得不面临未来所有相关场景的成倍复制开销。

<span id="把人当作情境的输入也让情境改变人" aria-hidden="true"></span>

## 议事会、使者与动态变化的戏剧组合

为了打破这种僵局，Adams 剖析了 King of Dragon Pass 的运作机制。在这款作品中，氏族由多位成员组成的议事会共同治理，每次面对危机时的发言倾向与建议都会随着在场成员的性格、专长而自然变化。不仅如此，这些成员还能作为使者被派往其他氏族进行交涉；而外出的经历与摩擦反过来又会重塑人物自身，使得下一次会面不可避免地带上上一次互动所留下的关系印记。 [作者发布的演讲整理稿](https://designersnotebook.com/Lectures/New_Vision/new_vision.htm)

由此提炼出的混合方案，核心在于明确划分“作者”与“系统”的职责：剧作者负责精心构筑核心情境与待解的戏剧问题，系统则负责根据当前符合条件的人物及其既有关系网络进行动态组合。具体到执行层面，当某个桥段仅仅需要“有人把请求送到”时，系统应当允许灵活替换前来的使者，而不必为此重写整段逻辑；只有当下一幕的因果真正取决于“这封信究竟是谁写的”时，系统才需要精准记录下该特定人物的身份，并将其作为后续冲突的触发器。 [原稿第 156–160 页](https://game.speldesign.uu.se/wp-content/uploads/2013/blog/Resolutions-to-Some-Problems-in-Interactive-Storytelling-Volume-2.pdf#page=158)

<span id="在纸面上让第二次见面发生变化" aria-hidden="true"></span>

## 纸面验证：区分“有效角色”与“可替换头像”

为了检验这套“情境驱动、人物填充”的逻辑，我们可以做一组未曾实际运行的纸面推演练习（注：此为本站设计的分析推演，并非原讲稿中的实验，也不属于任何原作的真实关卡）：

设定与角色分配：准备一张核心“事件卡”，情境为两村为修筑桥梁协商共享木材。本村有两名候选人物：甲熟悉对方村落的底细，乙熟悉木材运输的门道。

第一轮推演：派其中一人出使，让他先问清对方的某一项核心条件，同时保留另一项条件留待后续协商。

状态更新：第一轮结束后，不改动事件卡，只修改一张人物卡——在卡片上明确记下，本村此轮派出的这位使者，最终是否兑现了自己向对方作出的承诺。

第二轮推演：再次使用同一张修桥事件卡展开交涉，重点观察对方村落愿不愿意在此时选择“先交付”木材。这里需要分清双方的责任边界：是否兑现承诺取决于本村派出的使者，而当下直接面临“是否先交付”这一风险抉择的则是对方。

通过这组两轮纸面推演，设计师可以完成两项关键排查：如果在把甲和乙两个名字直接对调后，整场交涉的可用选项、最终结果以及对方下一次的态度都没有发生任何实质改变，那就说明这两个人物目前只是换皮的“头像”，必须补充能真正影响谈判筹码的个人特质；反之，如果每换一个人出使，设计师就觉得必须把整套谈判场景从头重写一遍，那就需要回头审视，哪些共通的局势限制原本就可以直接沉淀到那张唯一的事件卡里，从而避免无谓的分支膨胀。
