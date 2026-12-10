---
title: "灰盒里听得见声音却辨不出方向：从《Fracture》总线避让拆解 UE 对白遮蔽排查"
subtitle: "Day 1 Studios 声音总监以《Fracture》的实际配置讲解 ducking，再用 UE 灰盒测试第一句话能否听清、环境声又在何时恢复。"
kind: "文章精读"
group: "互动音频"
year: "2009"
categories: ["design","engine","authors"]
keywords: ["音频","动态混音","ducking","对白避让","抢占","声部优先级","淡入淡出","Sound Class","Sound Mix","Fracture","Zachary Quarles","Day 1 Studios"]
sourceAuthors: ["Zachary Quarles"]
status: "原文精读"
sources: [{"label":"Zachary Quarles 原文 · Game Audio Theory: Ducking","url":"https://www.gamedeveloper.com/audio/game-audio-theory-ducking"},{"label":"Epic · Push Sound Mix Modifier","url":"https://dev.epicgames.com/documentation/en-us/unreal-engine/BlueprintAPI/Audio/PushSoundMixModifier"},{"label":"Epic · Set Sound Mix Class Override","url":"https://dev.epicgames.com/documentation/unreal-engine/API/Runtime/Engine/UGameplayStatics/SetSoundMixClassOverride"},{"label":"Epic · Clear Sound Mix Class Override","url":"https://dev.epicgames.com/documentation/en-us/unreal-engine/BlueprintAPI/Audio/ClearSoundMixClassOverride"}]
related: ["gdc-2016","interview-expedition-33","interview-super-mario-wonder"]
---

在 UE 灰盒里跑通一次遭遇战时，常会遇到一种让人迟疑的混音问题：玩家明确听见指路对白已经播出来了，却没听清关键的左右方向。排查这类问题不能一上来就盲目拉高语音音量，第一步得先确认语音确实拿到了播放机会，紧接着再定位究竟是哪一路同期发声的音频盖住了关键词。2009 年 1 月 29 日，Day 1 Studios 当时的声音总监 Zachary Quarles 发表了《Game Audio Theory: Ducking》，档案阅读了原文全文，内容涵盖声音优先级、总线组织、《Fracture》的混合样例以及恢复策略。原项目运行在 Day 1 自研的 DESPAIR 引擎、FMOD 和内部工具链上，而本文后半部分的 UE 灰盒验证练习则属于本站整理的迁移方法。 [作者原文与履历](https://www.gamedeveloper.com/audio/game-audio-theory-ducking)

<span id="播得出来还要听得清楚" aria-hidden="true"></span>

## 声音优先级解决资源竞争，总线避让处理混音遮蔽

很多开发者排查对白听不清时，容易把声道资源竞争和总线混音遮蔽混为一谈。声音优先级决定的是有限播放通道分配给谁，解决的是“有没有机会出声”的问题；一旦雨声、机械运转声和任务对白已经同时播了出来，玩家却依然听不清人声，这就不再是优先级淘汰，而是音量和频段互相遮蔽的结果。声音避让（Ducking）正是为了解决后者，它在特定事件持续期间对选定背景声音主动降低增益，等事件结束后再把音量恢复原状，因此工程上的合理顺序永远是先确认语音已经正常发声，再去评估混音关系。 [原文的 Priorities 与 Bus 两节](https://www.gamedeveloper.com/audio/game-audio-theory-ducking#:~:text=Priorities)

要让避让动作准确落在目标声音上，前提是得把音频总线（Bus）的分组理顺，因为总线结构直接决定了哪些声音会跟着一起变化。Quarles 在原文中用不同地表的脚步声举例说明同类声音该如何归组管理；沿着同样的逻辑，我们在设计本站的 UE 练习时，将任务对白、安全预警、背景音乐和机械环境声分别交给独立路线控制，让避让触发时只压低音乐与机械环境声，同时完整保留安全预警的独立控制权限，避免重要提示音跟着背景一起被误伤。 [原文的总线层级示例](https://www.gamedeveloper.com/audio/game-audio-theory-ducking#:~:text=bus%20hierarchy)

<span id="fracture的一条对白怎样进出混音" aria-hidden="true"></span>

## 《Fracture》的混合参数、包络时机与冲突复查

在《Fracture》的音频制作流程中，团队结合使用 FMOD 与内部音频工具，并将故事类对白在 FMOD Designer 中统一归入 VO_Story 事件分类下进行管理。内容制作人员可以直接在内部过场工具 Outtake 中配置避让行为：当对白触发时，目标背景音轨会在 500 毫秒内平滑下降到相对原音量 -9 dB 的位置，并在整段对白持续期间保持这一衰减量，直到对白结束后再花 1,000 毫秒逐步恢复正常。这套工作流还支持可选的提前避让设置，但需要留意的是，档案记载的这组数据只是项目中的一份具体配置样例，并不能当作适用于所有项目的统一参数结论。 [原文的 Practice 一节](https://www.gamedeveloper.com/audio/game-audio-theory-ducking#:~:text=VO_Story)

即便有了明确的包络曲线，实际听感依然会受到语句节奏和关卡变化的影响。如果混音在触发瞬间才开始往下压，句首的关键词很可能在背景还没降到位时就已经漏掉了；反过来，如果对白中间每出现一点短暂停顿就立刻把背景推回来，整段音频就会产生明显的反复起伏感。原作者在文中特别提醒，过于频繁或衰减过强的避让动作反而会分散玩家的注意力，而且每当关卡里新增一次战斗或环境遭遇后，都需要重新试听并检查新加入的声音是否制造了新的频段冲突。 [原文的 Pacing 与 Conclusion](https://www.gamedeveloper.com/audio/game-audio-theory-ducking#:~:text=game%20pace)

<span id="ue-对照练习" aria-hidden="true"></span>

## 迁入 UE 灰盒的对照测试与三步控制

为了把这套思路落到 UE 灰盒里验证，我们需要搭一间尽量贴近实际游玩条件的测试房。准备三条总时长相等的测试录音，分别把指路出口的颜色词安排在句首、句中和句尾。测试时让玩家根据听到的颜色走向对应出口，或者如实回答没听清，并在多次测试间轮换素材以排除背板记忆的影响。对照组的 A/B 两个方案必须保持测试录音、对白基础音量、发声位置、播放设备、系统主音量以及触发的音频事件完全一致，唯一的变量在于 B 方案启用了避让逻辑；测试房内可以暂时关闭字幕以纯粹检验听辨清晰度，但实际游戏交付时仍需保留完整的字幕选项。

在 UE 中实现 B 方案的避让控制，可以拆成三个具体的操作步骤：

1. 进入测试房或触发对应事件时，激活专用的 Sound Mix 资产以接管当前混音状态。 [激活 Sound Mix](https://dev.epicgames.com/documentation/en-us/unreal-engine/BlueprintAPI/Audio/PushSoundMixModifier)
2. 仅针对背景所属的 Sound Class 设置音量覆盖，如有需要则勾选应用到下属子类；按照示例里的 -9 dB 换算，将线性音量增益设为 `10^(-9/20) ≈ 0.355`，淡入时间设为 0.5 秒，音高比保持为 1。 [设置音量覆盖](https://dev.epicgames.com/documentation/unreal-engine/API/Runtime/Engine/UGameplayStatics/SetSoundMixClassOverride)
3. 当最后一个仍在播放的对白实例结束或被主动取消时，清除该 Sound Mix 覆盖并按 1 秒淡出恢复；遇到多句对白重叠播放的情况，必须依靠活跃实例计数来判断是否真正清零，防止前一句结束时的回调提前把背景音量推回去。 [清除并淡出覆盖](https://dev.epicgames.com/documentation/en-us/unreal-engine/BlueprintAPI/Audio/ClearSoundMixClassOverride)

记录观察数据时，建议重点核对三种关键词位置下的首次听辨正确数、背景音量的起伏感，以及同期播放的安全预警有没有被玩家顺利察觉。如果测试结果显示玩家只漏掉了句首第一个词，可以保持当前的衰减幅度不变，单独对比“与对白同时开始避让”和“提前避让”两种触发时机；如果安全预警变得模糊不清，则需要回头检查 Sound Class 的分组与路由是否串线。此外，别忘了在完全安静的场景里空跑一遍逻辑，确认这套机制没有带来多余的音量跳变。需要明确的是，上述 UE 练习与排查建议仅适用于当前的测试录音、硬件设备和关卡条件，不能直接当成已经完成验证的通用结论。
