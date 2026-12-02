---
title: "队友说出任务目标时，应该把哪些声音调低？"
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

有人听见队友说了一句话，却没听清该往左还是往右。打开工程看，对白确实从头播到了尾。此时还有两个问题要分开查。**这条声音是否获得了播放机会？播放的时候，其他声音是否给它留下了能听清字词的空间？**

2009 年 1 月 29 日，Day 1 Studios 当时的声音总监 Zachary Quarles 发表《Game Audio Theory: Ducking》。本文通读了从关卡节奏、声音优先级和总线分组，到《Fracture》工具实例如何设置衰减及恢复的全文。原作使用的是 Day 1 的 DESPAIR 引擎、FMOD 和内部工具。最后的 UE 实验是本站提供的迁移练习。[作者原文与履历](https://www.gamedeveloper.com/audio/game-audio-theory-ducking)

## 播得出来，还要听得清楚

假设场景里有雨声、机械运转声和一段任务对白。声部数量耗尽时，系统需要决定哪些声音能继续播放，这涉及优先级。即使三条声音都在播放，机械声仍可能盖住对白里的一个关键词。Ducking 是在某个事件发生时让选中的其他声音降低增益，事件结束后再恢复。Quarles 把优先级与总线分开讨论，正好对应两种故障。调试时先检查对白有没有真实出声，再去判断它在整段混音里是否清楚。[原文的 Priorities 与 Bus 两节](https://www.gamedeveloper.com/audio/game-audio-theory-ducking#:~:text=Priorities)

总线决定一次改动会牵动什么。作者让同类声音归组，举例说可以一起调整不同地表上的脚步声。放到练习场景里，我会把任务对白、关键预警、音乐、环境机械声单独命名。在一次指路对白里，可以改变后两组的音量并保留预警的独立控制。否则当同事说“风机关小点”，一个总控旋钮也许顺手把倒计时提示关小了。[原文的总线层级示例](https://www.gamedeveloper.com/audio/game-audio-theory-ducking#:~:text=bus%20hierarchy)

## 《Fracture》的一条对白怎样进出混音

作者给出了能还原的例子。故事对白在 FMOD Designer 里归入 `VO_Story`，内容人员在内部过场工具 Outtake 中配置这次触发。例子里，其他声音用 500 毫秒降到相对目标 −9 dB，保持到该段对白结束，再用 1,000 毫秒恢复。作者还描述了一项可选设置，可以让避让先于语音开始。这是一个文件的配置，全文没有把这三个数字当作全游戏统一参数。[原文的 Practice 一节](https://www.gamedeveloper.com/audio/game-audio-theory-ducking#:~:text=VO_Story)

为什么要分别听下降沿和恢复沿？假如关键指令的第一个字出现得很早，环境还没降下来，后半句再清楚也可能来不及。另一方面，如果每句短语结束就立刻恢复原音量，连续对话中的停顿会使背景一会儿冲上来、一会儿沉下去。作者在结尾提醒过于频繁或猛烈的避让会分散注意力。还要回到关卡里听。临时增加一次遭遇，就可能让原本安静处的一整段对白需要重测。[原文的 Pacing 与 Conclusion](https://www.gamedeveloper.com/audio/game-audio-theory-ducking#:~:text=game%20pace)

## UE 对照练习

建一个没有字幕的短时听辨测试房，现实使用时仍保留游戏原有的字幕选项。准备三段等长的指路对白，分别把出口颜色放在句首、句中、句尾。让受试者走向听见的颜色，并允许回答“没听清”。轮换三组测试材料，避免靠上一轮的记忆选对。

1. **建立对照。** A 版按原音量播放，B 版保留相同的对白音量、位置和录音，只让环境与音乐在对白期间避让。锁定设备、主音量和空间位置。先让两版播放完全相同的声音事件，避免把并发播放差异错归给混音。
2. **实现音量包络。** 测试房激活一份专用 Sound Mix。对白需要开始时，给背景 Sound Class 设置音量覆盖，按需把覆盖应用到子类。要重做原文的样例，可以从线性增益 `10^(-9/20) ≈ 0.355`、进入时间 0.5 秒开始。保持音高比例 1。最后一条对白结束或被取消时清除覆盖，以 1 秒插值回到被覆盖前的设置。多段对白有交叠时，跟踪仍在播放的实例，避免上一句的完成回调提前恢复背景。[激活 Sound Mix](https://dev.epicgames.com/documentation/en-us/unreal-engine/BlueprintAPI/Audio/PushSoundMixModifier) · [设置音量覆盖](https://dev.epicgames.com/documentation/unreal-engine/API/Runtime/Engine/UGameplayStatics/SetSoundMixClassOverride) · [清除并淡出覆盖](https://dev.epicgames.com/documentation/en-us/unreal-engine/BlueprintAPI/Audio/ClearSoundMixClassOverride)
3. **把结果分开记。** 记录三种关键词位置的首次辨认正确数，再问玩家有没有察觉背景反复起伏。同时播放另一个安全预警，请他举手指出听到的时刻。如果对白更清楚却丢了预警，先重查分组与路由。如果只漏句首，下一轮保留目标衰减量，仅比较同时开始与提前避让。

这项测试只衡量这三段录音、当前环境和设备上的结果。把场景换成安静房间再听一遍，才能判断同一包络是否在本来就很清楚的地方制造了多余的音量变化。
