---
title: "全证集齐才准入场：为什么《超侦探事件簿 雾雨谜宫》依然要考玩家推理？"
subtitle: "小高和刚在 GDC 2023 谈到一条办案规则。沿调查、对质和角色能力追下去，再用一部剧院货梯测试玩家究竟卡在哪里。"
kind: "开发者访谈"
group: "GDC 2023"
year: "2023"
categories: ["gdc", "design", "authors"]
keywords: ["Master Detective Archives", "RAIN CODE", "超侦探事件簿 雾雨谜宫", "Kazutaka Kodaka", "小高和刚", "推理游戏", "证据", "Solution Key", "Forensic Forte", "谜题设计", "叙事关卡", "GDC Expo", "Gematsu", "Shacknews"]
interviewees: ["Kazutaka Kodaka"]
sourceAuthors: ["Sal Romano", "Nick Tan"]
status: "访谈全文精读"
related: ["gdc-2023", "gdc-2020-baba-rules", "interview-outer-wilds-pathing"]
sources:
  - label: "Gematsu · Sal Romano 在 GDC 2023 采访后刊出的十四问"
    url: "https://www.gematsu.com/2023/03/master-detective-archives-rain-code-interview-with-kazutaka-kodaka-at-gdc-2023"
    interview: {format: "GDC 现场采访", guest: "Kazutaka Kodaka"}
  - label: "Shacknews · Nick Tan 的同届采访，演示报道之后附十问"
    url: "https://www.shacknews.com/article/134770/mystery-detective-archives-rain-code-preview-gdc-2023"
  - label: "Spike Chunsoft · 旧金山 GDC Expo 参展安排及编剧身份"
    url: "https://www.spike-chunsoft.com/news/gdc2023/"
  - label: "Spike Chunsoft · 谜迷宫中的陈述、选证与反驳操作"
    url: "https://www.spike-chunsoft.com/news/master-detective-archives-rain-code-areas-mystery-labyrinth-reasoning-deathmatch-basics-and-more-revealed/"
---

<span id="拿到线索之后玩家还要完成一次判断" aria-hidden="true"></span>

## 集齐线索只是推理的起点

在《超侦探事件簿 雾雨谜宫》中，搜证并非推理的终点，而是进入高潮对决的准入门槛。主角幽玛（Yuma）需要借助其他侦探的超侦探能力（Forensic Fortes）调查现场，将部分关键发现转化为解谜钥匙（Solution Keys）。正如编剧小高和刚（Kazutaka Kodaka）在Gematsu专访第3问中所解释的，玩家必须先收集齐案件的全部证据，小死神（Shinigami）才会创造出谜迷宫（Mystery Labyrinth）；但拿齐材料只是第一步，玩家依然需要理解并主动运用这些证据来推进迷宫中的交锋。 [Gematsu 第 3 问](https://www.gematsu.com/2023/03/master-detective-archives-rain-code-interview-with-kazutaka-kodaka-at-gdc-2023#:~:text=During%20an%20interrogation)

本文结合两家媒体的完整访谈与发行商公开资料展开分析。这些一手信息源自2023年旧金山游戏开发者大会（GDC）闭门展示后的媒体采访：Sal Romano于3月28日在Gematsu刊出了14问访谈，而Nick Tan则在观看20分钟实机演示后，于3月29日在Shacknews发表了10问报道（其中Shacknews明确提及现场由公关代表提供口译支持）。 [Gematsu 访谈](https://www.gematsu.com/2023/03/master-detective-archives-rain-code-interview-with-kazutaka-kodaka-at-gdc-2023) · [Shacknews 访谈](https://www.shacknews.com/article/134770/mystery-detective-archives-rain-code-preview-gdc-2023) · [发行商参展公告](https://www.spike-chunsoft.com/news/gdc2023/)

然而，拿到材料、理解它的证明力，以及在紧张的界面交互中及时作出反应，在设计上是三个完全独立的环节。根据Gematsu第1、6、7问及发行商对“推理死亡竞赛”（Reasoning Death Match）的说明，玩家需要在迷宫的激烈交锋中从具体陈述里揪出矛盾，并用正确的解钥加以反驳，同时还要抵御无关干扰陈述的误导。 [Gematsu 第 1、6、7 问](https://www.gematsu.com/2023/03/master-detective-archives-rain-code-interview-with-kazutaka-kodaka-at-gdc-2023#:~:text=Will%20there%20be%20an%20easy%20way) · [发行商对对质操作的说明](https://www.spike-chunsoft.com/news/master-detective-archives-rain-code-areas-mystery-labyrinth-reasoning-deathmatch-basics-and-more-revealed/)从关卡设计的角度来看，如果测试者在试玩后抱怨“我知道该用哪张卡，但根本来不及选”，团队就应该优先排查动作窗口的时长与选证UI的响应速度；反之，如果测试者反馈“两张解钥都能证明他在说谎”，设计师则必须回过头检查反派的陈述是否在时间、地点或指代对象上写得过于含混。

<span id="写案件可以从答案出发也可以从一种能力出发" aria-hidden="true"></span>

## 超侦探能力是工具而非答案

要让搜证后的推理依然成立，超侦探能力就绝不能直接替玩家揭晓谜底。小高和刚在Gematsu第11问中谈到了案件设计的两种创作顺序：一种是先构思好案件诡计，再为侦探匹配适合调查该诡计的能力；另一种则是先确立某种能力，再围绕它去搭建案件。这些能力包括Gematsu第11问提到的穿墙，以及Shacknews第7问中提及的变装与控制动物。 [Gematsu 第 11 问](https://www.gematsu.com/2023/03/master-detective-archives-rain-code-interview-with-kazutaka-kodaka-at-gdc-2023#:~:text=What%20was%20the%20process) · [Shacknews 第 7 问](https://www.shacknews.com/article/134770/mystery-detective-archives-rain-code-preview-gdc-2023#:~:text=Are%20you%20sharing%20any%20information)

针对这种能力设计，我们建议开发团队在纸面原型阶段就做一次边界检查，分别写清“使用穿墙后玩家看见了什么”以及“看见之后玩家仍需要判断什么”。如果这两行笔记的答案都是“谁拿走了道具”，那就说明这项能力已经越俎代庖，直接替后续的推理谜题交了卷；理想的写法应该是穿墙后只看见了后台的第二个道具箱，玩家依然需要结合物品编号、证词所指代的具体对象以及出现时间来进行交叉比对。同时，设计师还应当自问：如果同一条事实仅仅通过隔着窗户张望就能看清，那么为了这一个点专门制作一套穿墙机制是否真的值得？需要说明的是，这一套纸面核查法是本站提出的开发建议，并非官方已完成的测试流程。

<span id="同一座城可以自由调查案件仍然有顺序" aria-hidden="true"></span>

<span id="推翻证词之后还可以改变对一个人的看法" aria-hidden="true"></span>

## 城市高压、重玩价值与角色信任

推理的难度与乐趣，同样深深植根于世界观与人物关系的塑造之中。根据Gematsu第4、12问的访谈信息，本作采用先选定街区再展开探索的结构，主线剧情会引导玩家前往城市各处，同时穿插着丰富的居民支线。Shacknews第5、6问则揭示了舞台“卡纳伊区”（Kanai Ward）的封闭生态：这座城市对外完全隔绝，由天照企业（Amaterasu）掌控秩序，企业会刻意压下所有对其不利的案件。这种高压设定不仅合理解释了为何需要外来侦探介入调查，也让当地居民普遍惜字如金，逼迫玩家必须从字里行间审视证词。 [Gematsu 第 4、12 问](https://www.gematsu.com/2023/03/master-detective-archives-rain-code-interview-with-kazutaka-kodaka-at-gdc-2023#:~:text=Kanai%20Ward%20isn%E2%80%99t%20really) · [Shacknews 第 5、6 问](https://www.shacknews.com/article/134770/mystery-detective-archives-rain-code-preview-gdc-2023#:~:text=there%20is%20a%20mega-corporation)

围绕多周目重玩体验，Shacknews访谈的第8、9问揭示了两种截然不同的游玩动机：第8问指出，重玩时玩家已经知晓案件真相，首次破案的悬念吸引力与二周目回看遗漏剧情、切换语音配音的体验完全不同；第9问则进一步补充了围绕侦探伙伴展开的支线内容。 [Shacknews 第 8、9 问](https://www.shacknews.com/article/134770/mystery-detective-archives-rain-code-preview-gdc-2023#:~:text=Are%20there%20any%20ideas%20about%20replayability)基于这一设计逻辑，本站建议开发团队在后续验证中明确区分两个测试目标：一是考察初见玩家能否凭借现有材料做出有效推断，二是评估回访玩家是否愿意为了某个配角再次进入游戏，因为单纯统计通关次数，并不足以区分主线推理与角色支线这两类内容的独立价值。

同样值得拆解的还有人物塑造。小高和刚在Gematsu第8、10问中提到，团队在设计角色时会先确立他们留给玩家的第一印象，再观察他们在高压环境下如何产生变化——这种成长未必是正面的，有时甚至会令人失望。此外，打造全新IP也让团队有机会将推理拓展为3D冒险形态，从而吸引更多其他类型的玩家。 [Gematsu 第 8、10 问](https://www.gematsu.com/2023/03/master-detective-archives-rain-code-interview-with-kazutaka-kodaka-at-gdc-2023#:~:text=high-stress%20situations)顺着这个思路，我们构思了一个尚未实施的原型测试建议：假设一位管理员信誓旦旦地报出某台设备的运行时间，玩家随后用运行记录指出了其中的不符。在测试中可以设计两个分支回复，一版让管理员坦率承认自己记错了，另一版则让他避开视线、反问是谁抄录的这份记录。同一道题、同一张证据，却能彻底改变后续的人物关系。测试后，我们可以分别询问试玩者“刚才哪句话站不住脚”以及“接下来你还愿不愿意请他帮忙”，借此把单纯的逻辑推理理解与玩家对角色的情感信任彻底区分开来。

<span id="ue-白盒练习这架钢琴能在-1810-乘货梯上楼吗" aria-hidden="true"></span>

## 本站自拟练习：虚幻引擎白盒测验与货梯谜题

为了将上述设计原则落到实处，本站设计了一套尚未搭建和实测的虚幻引擎（UE）白盒练习，用来检验玩家在“集齐证据”与“完成推理”之间的真实表现。白盒场景只需要两个基础房间：一楼值班室和二楼排练厅。本案的核心证词是：“备用钢琴18:10坐北货梯从一楼运到二楼。”

玩家在探索中可以反复查看两张线索卡片，且所有记录均采用同一套标准时钟。第一张是实际运行日志，上面清晰记录着18:00—18:30期间，北货梯轿厢一直停在一楼；第二张是18:20拍摄的舞台照片，画面仅能证明此时舞台上确实放着一架钢琴，并不能说明它是通过什么路线运上来的。

| 试玩位置 | 让玩家做什么 | 观察哪一种错误 |
| --- | --- | --- |
| 只看完照片 | 尝试进入对质，再自行返回值班室 | 若玩家不知道还有材料，先修调查提示。此刻还无法观察他的选证能力。 |
| 两张卡都已拿到 | 从“18:10 乘北货梯上楼”和“18:20 台上有钢琴”中选出可证伪的说法，再挑一张证据 | 正确组合是第一句和运行日志。照片支持第二句，却无法证明琴用了哪部货梯。 |
| 同一玩家换成不限时版本 | 保留原题；允许随时调出证据，把选择理由说给旁观者 | 若口头能解释矛盾、限时版却反复错过操作窗口，记录这两种表现，再决定是否调慢呈现速度。 |

如果未来开展实测，我们规划了三个阶段的观察流程：

调查完整性检查：观察玩家是否只拿了舞台照片就急着进入对质，随后被迫返回值班室。如果玩家在返回时并不知道自己还缺关键材料，团队就应当优先修改场景的调查提示；在此阶段，系统根本无法准确判断玩家的选证推理能力。

核心矛盾对质：当玩家拿齐两张卡片后，系统在“18:10北货梯上楼”与“18:20台上有钢琴”两句陈述中，要求玩家选出可证伪的陈述及对应证据。这里的唯一正解是用“实际运行日志”去反驳“18:10北货梯上楼”，因为舞台照片恰恰是支持“18:20台上有钢琴”的。

限时干扰排查：让同一位测试者在取消时间限制的条件下重试，允许其随时调阅卡片并口述推理过程。如果测试者口述时能把逻辑解释得清清楚楚，却在限时模式下反复错过时机，团队就该先记录下这些数据，再决定是否要减慢界面文字的呈现速度。需要注意的是，由于第二遍测试存在记忆熟悉效应，它只适合用来听取玩家的口述解释；如果想要科学地隔离出“时间限制”对推理的真实影响，就必须另外制作一道难度相近的新题，并让两组初见玩家交叉交换限时与不限时的测试顺序。

在这个白盒练习的最后，我们还建议做一个极具启发性的变量替换：把一楼值班室里的“实际运行日志”换成一张“计划检修单”，时间维持18:00—18:30不变。从严谨的逻辑学来看，一份事前的检修计划并不能百分百证明当时的实际执行情况，此时玩家手头的材料其实不足以严格推翻原证词。设计师可以找另一位初见测试者来玩这个修改版，让他说出“还缺哪条关键事实”；如果此时系统的UI依然强迫玩家按原答案去反驳，那就说明关卡的证据链条本身存在逻辑漏洞。倘若后台数据仅仅统计玩家“找齐了几张卡”，就会把原始版和修改版都糊里糊涂地记成“成功调查”，从而彻底漏掉一个最核心的问题——玩家的推理究竟成不成立。
