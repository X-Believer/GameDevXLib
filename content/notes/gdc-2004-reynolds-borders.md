---
title: "议和了，邻居为什么还在我的城旁盖城？"
subtitle: "Brian Reynolds 在 GDC 2004 用三代策略游戏解释，给玩家画清一条边界，为什么也能给 AI 一个更好的决策依据。"
kind: "GDC 精读"
group: "GDC 2004"
year: "2004"
categories: ["gdc","design"]
speakers: ["Brian Reynolds"]
keywords: ["Brian Reynolds","Big Huge Games","文明 II","席德·梅尔的半人马座阿尔法星","国家的崛起","Rise of Nations","Alpha Centauri","战略 AI","领地","关卡原型","外交","曼哈顿距离"]
status: "全场转录精读"
related: ["gdc-2012-decisions","patel-pathfinding-astar","gdc-2006-wright-spore"]
sources:
  - label: "Game Developer / Gamasutra · GDC Radio 讲演完整口述与问答"
    url: "https://www.gamedeveloper.com/game-platforms/column-podcast-transcript-brian-reynolds-on-how-ai-enables-designers-"
  - label: "GDC 2004 · 讲者署名的 17 页 PDF"
    url: "https://media.gdcvault.com/gdc04/slides/ai_and_design.pdf"
  - label: "GDC Radio · 原节目发布说明"
    url: "https://www.gamedeveloper.com/game-platforms/podcast-big-huge-games-reynolds-on-how-ai-enables-designers-"
---

在策略游戏里，玩家刚与邻国签下和平协议，转头却发现电脑控制的移民队伍依旧大摇大摆地走过自家城门口，甚至在两座己方城市之间的空地上直接拍下一座新城。玩家直觉上能立刻指出这种行为有多冒犯，但在早期游戏的代码逻辑里，地图上往往根本不存在一个双方共同承认的“这里属于谁”的状态。Brian Reynolds 在回顾早期《文明》与《殖民帝国》的开发经历时，正是用这种认知落差，解释了为什么团队必须将玩法规则原型与 AI 原型放在一起同步迭代。只要给地图上的地块赋予明确的归属权，就能同时重塑玩家的扩张策略、电脑能够读取的世界信息，以及双方在日后如何理解一纸外交协议。[大会讲义，第 11 页](https://media.gdcvault.com/gdc04/slides/ai_and_design.pdf#page=11) · [口述全文](https://www.gamedeveloper.com/game-platforms/column-podcast-transcript-brian-reynolds-on-how-ai-enables-designers-)

本文所依据的素材归档自 2004 年的一场演讲，Gamasutra 随后在 2006 年发布了同场 GDC Radio 节目录音与完整口述稿，内容从开场一直延续至六个观众提问（其中最后一问包含两次发言）。需要说明的是，大会 Vault 条目的讲者栏虽然标注为 Rishi Bhattacharya，但鉴于讲义标题页、节目发布方以及逐字稿均明确署名为 Brian Reynolds，本站档案统一采用这三项一致的署名，文中所涉页码均指代 PDF 原始页码。[讲义署名，第 6 页](https://media.gdcvault.com/gdc04/slides/ai_and_design.pdf#page=6) · [节目发布说明](https://www.gamedeveloper.com/game-platforms/podcast-big-huge-games-reynolds-on-how-ai-enables-designers-) · [Vault 元数据](https://www.gdcvault.com/play/1022851)



## 从城边两格，到地图上的国界

为了解决电脑随处乱闯的尴尬，《文明 II》在每座城市周围划出了两格宽的排斥区域。有了这层边界，电脑终于能够做出两件朴素的判断：知道什么时候该要求闯入的邻居离开，也能在和平时期主动绕开对方的城市。然而，只要玩家两座城市的保护范围没有完全衔接上，盟友依然可以穿过中间的“无主空地”，直接在玩家自认为囊中之物的岛屿中央建城。Reynolds 同时指出，外交声誉系统也面临着同样的信息割裂问题：如果玩家对某位邻居的违约行为，另一个邻居永远无从知晓，玩家很快就会摸清这套世界记忆的失忆边界并加以利用。[大会讲义，第 11 页](https://media.gdcvault.com/gdc04/slides/ai_and_design.pdf#page=11)

到了《半人马座阿尔法星》，开发团队从早期《文明》结算画面里的地图回放中找到了破局灵感。那套回放系统原本只是在终局时按城市远近给格子着色，用来展示版图变迁；团队决定将这种“领地归属”直接变成游戏进行中的实时可见状态。一旦数据变得双方可见，同一份地图信息就能立刻为外交系统提供全新的判断维度：处于同一块大陆上的两个派系，究竟是直接接壤，还是中间隔着一个共同的邻居？这两种地缘关系在外交上的分量截然不同。值得注意的是，这种体验升级完全源于传给决策系统的世界状态变丰富了，读者无须先假定团队一定替换了某种更复杂的底层 AI 算法。[大会讲义，第 12 页上半](https://media.gdcvault.com/gdc04/slides/ai_and_design.pdf#page=12) · [讲者回忆结算地图](https://www.gamedeveloper.com/game-platforms/column-podcast-transcript-brian-reynolds-on-how-ai-enables-designers-#:~:text=the%20very%20first%20Civilization)

随后的《国家的崛起》进一步把可见边界带进了即时战略游戏。当国界线真正在地图上画出来后，玩家一眼就能看清自己还能在哪里动工建造。试玩者很快就发掘出了新打法：在开局阶段抢先铺开大量小城、圈占资源，随后再想办法守住这片骤然扩大的疆域。第一版电脑面对这种扩张节奏一度十分吃力。随着越境损耗和补给车等机制也陆续与国界挂钩，电脑必须学会判断何时集结兵力、何时原地等待，以及哪些单位应当编入同一支队伍协同行动。设计评审完全可以从这段经历中提炼出两个核心追问：新规则会让玩家发掘出什么意想不到的做法？电脑对手又是否看得见同一个状态变化？很多时候，这两个问题的真实答案必须等到第一个可玩的原型跑起来才会浮现。[大会讲义，第 12 页下半](https://media.gdcvault.com/gdc04/slides/ai_and_design.pdf#page=12) · [试玩者怎样发现新的扩张方式](https://www.gamedeveloper.com/game-platforms/column-podcast-transcript-brian-reynolds-on-how-ai-enables-designers-#:~:text=testers%20started%20to%20talk%20about%20this%20strategy)



## 玩家能从行为里认出一个虚构人物吗？

在同一场演讲中，Reynolds 还将话题延伸到了角色塑造与信息传达上。《半人马座阿尔法星》的玩家在进入游戏前或许早已熟知历史上的恺撒，却对《半人马座阿尔法星》里原创的派系领袖一无所知。他以领袖 Deirdre 为例：这位角色非常在意各项政策对星球环境造成的净影响。玩家在游玩过程中，正是通过观察她如何评价特定政策、在什么条件下愿意缔结同盟，才逐渐拼凑出她真正看重的核心价值观。只要把人物性格牢固地挂载于可见的规则后果之上，同一组数值变化就能同时驱动经济收益、外交态度与角色叙事。针对这一机制，本站建议在测试时设置两组对照实验：先让两套不同的政策组合产生相近的环境后果，检验角色的行为反应是否保持一致；再保持经济收益大体相近而翻转环境后果，观察玩家能否据此准确预期她的态度转变。[大会讲义，第 13 页](https://media.gdcvault.com/gdc04/slides/ai_and_design.pdf#page=13) · [Deirdre 对政策后果的反应](https://www.gamedeveloper.com/game-platforms/column-podcast-transcript-brian-reynolds-on-how-ai-enables-designers-#:~:text=For%20example%20Lady%20Deirdre)

演讲尾声，Reynolds 简短探讨了程序化生成内容与重玩价值，强调不仅要让每局的初始局势有所差异，更要为玩家留下值得权衡与承担后果的选择。在随后的问答环节，有观众追问开发团队是否会关闭图形和声音渲染，让电脑在后台高速自我对局。他确认团队确实使用过这种自动对局方式，借此快速暴露玩法规则在长期演化下产生的极端后果；紧接着有人问及究竟何时才算“调校完成”，他的回答则非常务实——一切取决于项目工期内还能容纳多少轮有效的迭代。这实际上为游戏测试划分出了两种不可替代的职责：后台自动对局能够以极高效率筛出异常的局势分布，但唯有真实的人类试玩，才能告诉团队为什么一位盟友的某个举动会让人在情感上觉得“非常失礼”。[口述末尾的六段问答](https://www.gamedeveloper.com/game-platforms/column-podcast-transcript-brian-reynolds-on-how-ai-enables-designers-) · [大会讲义，第 14–15 页](https://media.gdcvault.com/gdc04/slides/ai_and_design.pdf#page=14)



## 在 35 格里验出两种建设许可的差异

为了把“可见边界”与“底层读取规则”一旦脱节会产生怎样的 Bug 具象化，我们可以构建一个极简的 7 列 5 行棋盘模型，将两座城市分别放置在 B3 和 F3 位置。这个自拟测试模型仅用于检验建设许可，两点间距离统一采用横向与纵向步数之和（曼哈顿距离），凡是距两城步数相等的地块一律记作中立。我们将对比两种归属规则：第一种仅承认距离城市两步以内的地块归属该城，第二种则将棋盘上的每一块地都划归距离最近的城市。商业游戏中的地形阻挡、外交状态、距离计算与领土算法自然各有各的复杂实现，而这个模型刻意将变量缩减到了可以逐格穷举核查的程度。[打开互动领地图](/labs/city-border/)

```python
from collections import Counter

def owner(x, y, radius):
    # B3 与 F3 用从零计数的格坐标表示。表格和地图应调用同一判断。
    left = abs(x - 1) + abs(y - 2)
    right = abs(x - 5) + abs(y - 2)
    if left == right or (radius is not None and min(left, right) > radius):
        return "neutral"
    return "west" if left < right else "east"

limited = [owner(x, y, 2) for y in range(5) for x in range(7)]
nearest = [owner(x, y, None) for y in range(5) for x in range(7)]
assert Counter(limited) == {"west": 11, "east": 11, "neutral": 13}
assert Counter(nearest) == {"west": 15, "east": 15, "neutral": 5}
assert sum(a != b for a, b in zip(limited, nearest)) == 8
# 固定为西城建设者，只能在己方领地动工。东城的四格变化不会改变这个布尔结果。
assert sum((a == "west") != (b == "west") for a, b in zip(limited, nearest)) == 4
```

通过逐格比对可以清晰看到规则切换带来的细微差异：以棋盘左上角的 A1 格为例，它距离西城三步、距离东城七步；在“仅限两步”规则下它属于中立空地，一旦切换到“最近城市”规则，它便立刻划归西城名下。而正中央的 D3 格距离两座城市均为两步，因此在两种规则下都应当保持中立。假设前端地图渲染已经切换到了新的归属规则，但电脑 AI 底层查询的依然是旧的领地表，整个 35 格棋盘上就会有 8 个格子的地块归属发生错位。如果进一步把测试视角缩小到西城的一名建设者身上，规定他只能在己方领地内动工，那么真正导致他建设许可发生变化的其实只有 4 个格子（东城一侧变化的 4 格并不会改变这名西城建设者的布尔判断结果）。这意味着，如果测试人员只习惯抽查两座城市的中心点以及正中线，上述两类数据不同步的错误都会被完全漏过。上述 Python 断言脚本已经实际运行验证；在虚幻引擎（UE）灰盒阶段，团队同样可以实施一项对应的自动化检查：直接枚举全部 35 个格子，逐一比对地图着色的领地状态、AI 查询接口返回的归属结果，以及双方建设者各自拿到的施工许可。
