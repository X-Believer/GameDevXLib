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

玩家接受了和平协议，电脑控制的邻居却仍留在城门口。玩家能说出哪里不对，程序里却没有一个双方都承认的“这里属于谁”。Brian Reynolds 回顾早期《文明》与《殖民帝国》时，用这个落差解释了为什么团队要一起做玩法原型和 AI 原型。给地图上的地块一个明确归属，能同时改变玩家的选择、电脑能读取的信息，以及双方日后怎样理解一纸协议。[大会讲义，第 11 页](https://media.gdcvault.com/gdc04/slides/ai_and_design.pdf#page=11) · [口述全文](https://www.gamedeveloper.com/game-platforms/column-podcast-transcript-brian-reynolds-on-how-ai-enables-designers-)

本篇按 2004 年会场归档。Gamasutra 在 2006 年发布了同场 GDC Radio 节目和完整口述稿。转录从开场延续至六个观众问题，最后一问分两次发言。大会 Vault 条目的讲者栏写着 Rishi Bhattacharya。讲义标题页、节目发布方和逐字稿均署名 Brian Reynolds，本站采用这三项一致的署名。以下页码指 PDF 页码。[讲义署名，第 6 页](https://media.gdcvault.com/gdc04/slides/ai_and_design.pdf#page=6) · [节目发布说明](https://www.gamedeveloper.com/game-platforms/podcast-big-huge-games-reynolds-on-how-ai-enables-designers-) · [Vault 元数据](https://www.gdcvault.com/play/1022851)

## 从城边两格，到地图上的国界

《文明 II》在城市周围增加了两格的排斥区域。电脑现在能做两件很朴素的事：知道何时该要求邻居离开，也能在和平时避开对方城市。不过只要两座城的保护范围接不上，盟友仍可能穿过空地，在玩家自认为属于自己的岛中央建城。Reynolds 同时提到，敌我声誉也有类似的信息问题。一个邻居已经见过的违约行为，若另一个邻居永远不知道，玩家会很快摸清系统的失忆边界。[大会讲义，第 11 页](https://media.gdcvault.com/gdc04/slides/ai_and_design.pdf#page=11)

《半人马座阿尔法星》的灵感之一来自早期《文明》结算时的地图回放。回放会按城市远近给格子着色，原本只是用来展示变迁。将领地变成游戏进行中的可见状态后，同一份数据可以给外交判断提供新问题：两国在同一大陆上，究竟是不是直接接壤？隔着共同邻居的国家，外交意义可能完全不同。变化发生在传给决策系统的世界状态上，读者无须先假定团队换了一种更复杂的 AI 算法。[大会讲义，第 12 页上半](https://media.gdcvault.com/gdc04/slides/ai_and_design.pdf#page=12) · [讲者回忆结算地图](https://www.gamedeveloper.com/game-platforms/column-podcast-transcript-brian-reynolds-on-how-ai-enables-designers-#:~:text=the%20very%20first%20Civilization)

《国家的崛起》又把可见边界带进实时策略游戏。线画出来，玩家一眼能看出还可以在哪里建造。试玩者于是抢先铺开小城、争取资源，接下来要设法守住更大的地区。第一版电脑会被这种玩法难住。后来越境损耗和补给车也依赖边界，电脑需要知道何时集结、等待，以及哪些单位属于同一支队伍。设计评审可以从中追问：新规则会让玩家发现什么做法？对手是否看得见同一个变化？这两问的答案可能要等第一次可玩的原型才会浮现。[大会讲义，第 12 页下半](https://media.gdcvault.com/gdc04/slides/ai_and_design.pdf#page=12) · [试玩者怎样发现新的扩张方式](https://www.gamedeveloper.com/game-platforms/column-podcast-transcript-brian-reynolds-on-how-ai-enables-designers-#:~:text=testers%20started%20to%20talk%20about%20this%20strategy)

## 玩家能从行为里认出一个虚构人物吗？

同一场演讲换了一个问题。《半人马座阿尔法星》的玩家熟悉现实中的恺撒，却不一定认识游戏里的派系领袖。Reynolds 举了 Deirdre 的例子：她关心一组政策对行星环境造成的净影响。玩家可以从她怎样评论政策、是否愿意结盟，逐渐理解她重视什么。把人物性格挂在可见的后果上，同样的数值变化便能同时进入经济、外交和叙事。测试时可以让两套政策产生相近的环境后果，看人物的反应是否一致；再保持经济收益相近而翻转环境后果，看玩家能否预期她的态度变化。后两项是本站提出的对照。[大会讲义，第 13 页](https://media.gdcvault.com/gdc04/slides/ai_and_design.pdf#page=13) · [Deirdre 对政策后果的反应](https://www.gamedeveloper.com/game-platforms/column-podcast-transcript-brian-reynolds-on-how-ai-enables-designers-#:~:text=For%20example%20Lady%20Deirdre)

Reynolds 在结尾简谈生成内容和重玩性。让局势不同，还要给玩家留下值得承担的选择。问答里有人追问团队会不会关闭图形和声音、让电脑自己快速对局。他确认用过自动对局，能借此发现玩法规则的后果。随后有人问何时算调完，答复落在工期内能做多少轮有效迭代。这给测试分出两种职责：自动对局能较快找到异常局势；人类试玩才能告诉团队，为什么一位盟友的行为让人觉得失礼。[口述末尾的六段问答](https://www.gamedeveloper.com/game-platforms/column-podcast-transcript-brian-reynolds-on-how-ai-enables-designers-) · [大会讲义，第 14–15 页](https://media.gdcvault.com/gdc04/slides/ai_and_design.pdf#page=14)

## 在 35 格里验出两种建设许可的差异

把两座城市放在七列五行棋盘上的 B3 和 F3。这个自拟模型只研究建设许可，距离采用横向与纵向步数之和，等距一律记作中立。第一种规则只认离城市两步以内的地块，第二种把每块地分给最近城市。商业游戏的地形、外交、距离和领土算法都有自己的实现。这个模型把变量缩减到可以逐格检查。[打开互动领地图](/labs/city-border/)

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

A1 到西城三步、到东城七步。只认两步时它中立，切换到最近城市就归西城。D3 距两城各两步，两种规则都应判为中立。如果地图改用新归属，电脑仍读旧的领地表，**8 格的地块归属**会对不上。再把问题缩到西城的一位建设者，规定他只可在己方动工，那么只有 **4 格的建设许可**会变化。只测两座城中心和正中线，两类错误都会漏过。在 UE 灰盒里可以先让测试枚举 35 格，对比地图着色与 AI 查询的归属，再分别核对两位建设者拿到的许可。上面的 Python 已实际运行，UE 灰盒是可继续实施的练习。
