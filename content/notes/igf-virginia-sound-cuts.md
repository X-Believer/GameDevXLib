---
title: "《Virginia》没有角色对白，剪辑怎样让人感觉刚发生了一场谈话？"
subtitle: "联合导演 Jonathan Burroughs 把声音放到画面切换的前后，用动作、音乐和省略让人物关系继续向前走。"
kind: "开发者访谈"
group: "Game Developer · Road to the IGF"
year: "2017"
categories: ["industry","design"]
sourceAuthors: ["Chris Kerr"]
interviewees: ["Jonathan Burroughs"]
keywords: "Virginia Variable State 叙事 剪辑 声音桥 无对白 动作表演 动态配乐"
status: "IGF 系列原创访谈专题研读 · 无对白、声音与实时剪辑"
sources: [{"label":"Chris Kerr 采访 Jonathan Burroughs · 声音与剪辑问答","url":"https://www.gamedeveloper.com/design/road-to-the-igf-variable-state-s-i-virginia-i-","interview":{"format":"公开文字访谈","guest":"Jonathan Burroughs"}}]
---

当你在第一人称叙事冒险游戏《Virginia》中扮演初任 FBI 探员调查少年失踪案时，你不会在关卡间经历漫长的赶路，也不会听到角色开口交谈。游戏通过类似电影剪辑的硬切跳过赶路过程和部分互动，只在保留下来的片段中让你自由走动和观察，并依靠剪点前后的声音变化来提示你应当专注当前房间，还是准备迎接下一场戏。

<span id="在对话之前开始或者在它结束之后抵达" aria-hidden="true"></span>

## 把场景边界卡在谈话之前与之后

在没有语音对白的作品里，如果让两名角色长时间面对面站立，玩家的注意力很快就会变成等待有人先开口。据 Jonathan Burroughs 介绍，《Virginia》在确定场景边界时，往往把切入点放在谈话开始之前，或者直接落在谈话刚刚结束之后，再由角色的肢体动作和配乐来承载情绪。 [导演谈无对白对剧本的约束](https://www.gamedeveloper.com/design/road-to-the-igf-variable-state-s-i-virginia-i-)

在这样的边界安排下，一扇正在合上的门，或者一名角色望向另一人却没有追上去的瞬间，就足以让玩家推断出刚才发生过什么。虽然前文提到的关门画面是用来说明这一思路的示意，但访谈本身强调的核心在于团队对场景切入与切出时机的选择。

<span id="声音可以先过门画面可以后到" aria-hidden="true"></span>

## 用声音桥梁与乐拍引导视觉切换

除了裁剪场景起止点，音频的错位进出同样决定了玩家对空间与时间的感知。在画面尚未切换时，下一场戏的环境声可以提前响起；而在画面已经跳到新场景后，上一场的声音也可以多停留片刻。

开发团队还会把剪点对齐到配乐的节拍上，或者根据玩家的推进节奏动态调整音乐。哪怕玩家正低头仔细查看画面中的某段文字，硬切依然可能直接发生。Burroughs 解释说，团队有意将这类文字细节留在背景层面，以便把更多叙事重心交给场面调度和角色表演本身。 [声音及实时剪辑问答](https://www.gamedeveloper.com/design/road-to-the-igf-variable-state-s-i-virginia-i-)

<span id="用同一段镜头试两次声音进入时机" aria-hidden="true"></span>

## 对照测试声音提前进入的半秒时差

如果想在自己的原创新作中验证这种声音桥接效果，可以设计一段从走廊切入会议室的短流程：第一个版本让会议室环境声与画面切换同时出现；第二个版本保持所有镜头不变，仅让会议室环境声提前半秒进入。

<figure class="archive-figure">
  <img src="../../labs/archive-figures/virginia-sound-bridge-zh.webp" width="900" height="570" loading="lazy" decoding="async" alt="两条时间线的画面都在同一刻切向会议室。第二条的会议室声音提前半秒出现。">
  <figcaption>本站的剪辑对照。第二版先让观众听见会议室，半秒之后才把画面切过去。</figcaption>
</figure>

测试时，可以请试玩者描述他们觉得自己是在哪一刻真正“到达”新空间的，以及角色在离开走廊前正在顾虑什么。如果试玩者在未见画面时已经产生对下一场戏的预期，同时仍能分清所处位置，说明这段提前进入的声音起到了导航作用；反之，如果他们误以为走廊里原本就站着人，则需要重新调整声音提前的时距或强化会议室的空间声学特征。
