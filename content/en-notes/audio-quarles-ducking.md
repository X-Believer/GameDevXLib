---
title: "When a teammate calls out the objective, which sounds should get quieter?"
subtitle: "Day 1 Studios’ audio director walks through a dialogue mix from Fracture. A UE greybox exercise tests whether players hear the first word and how naturally the ambience returns."
kind: "文章精读"
group: "互动音频"
year: "2009"
categories: ["design","engine","authors"]
keywords: ["audio","dynamic mixing","ducking","dialogue intelligibility","voice stealing","voice priority","fade","Sound Class","Sound Mix","Fracture","Zachary Quarles","Day 1 Studios"]
sourceAuthors: ["Zachary Quarles"]
status: "原文精读"
sources: [{"label":"Zachary Quarles · Game Audio Theory: Ducking","url":"https://www.gamedeveloper.com/audio/game-audio-theory-ducking"},{"label":"Epic · Push Sound Mix Modifier","url":"https://dev.epicgames.com/documentation/en-us/unreal-engine/BlueprintAPI/Audio/PushSoundMixModifier"},{"label":"Epic · Set Sound Mix Class Override","url":"https://dev.epicgames.com/documentation/unreal-engine/API/Runtime/Engine/UGameplayStatics/SetSoundMixClassOverride"},{"label":"Epic · Clear Sound Mix Class Override","url":"https://dev.epicgames.com/documentation/en-us/unreal-engine/BlueprintAPI/Audio/ClearSoundMixClassOverride"}]
related: ["gdc-2016","interview-expedition-33","interview-super-mario-wonder"]
---

A playtester heard a teammate speaking but missed whether they said “left” or “right.” In the editor, the dialogue played all the way through. That leaves two questions for the audio team. **Did the line get a voice? Once it started, did the mix give the player enough space to hear the words?**

On January 29, 2009, Zachary Quarles, then audio director at Day 1 Studios, published *Game Audio Theory: Ducking*. His account connects level pacing, voice priorities and bus routing with a specific example of attenuation and recovery in *Fracture*. Day 1 used its DESPAIR engine, FMOD and internal tools. The UE exercise at the end is this archive’s adaptation. [Original article and author bio](https://www.gamedeveloper.com/audio/game-audio-theory-ducking)

## Hearing a voice and understanding the words

Imagine rain, machinery and a mission briefing playing together. When the engine runs out of voices, priority helps it decide which sounds keep playing. Even when all three get a voice, the machinery can still mask the one word the player needs. Ducking temporarily lowers the gain of selected sounds in response to an event and restores it afterward. Check whether the dialogue actually played, then listen to its place in the whole mix. [Quarles on priorities and buses](https://www.gamedeveloper.com/audio/game-audio-theory-ducking#:~:text=Priorities)

Bus routing determines which sounds a single change affects. Quarles groups related sounds so that footsteps on different surfaces, for example, can be adjusted together. In our test scene we can give mission dialogue, warnings, music and machinery separate groups. During a direction cue, we can lower the last two while keeping control over warnings. That distinction matters when a request to turn down a noisy fan would otherwise turn down a countdown cue as well. [Bus hierarchy example](https://www.gamedeveloper.com/audio/game-audio-theory-ducking#:~:text=bus%20hierarchy)

## Following one line through the Fracture mix

The team routed story dialogue to `VO_Story` in FMOD Designer and set up its trigger in Outtake, their internal cutscene tool. In Quarles’s example, other sounds fade to −9 dB relative to their starting level over 500 ms, stay there until the line ends, then recover over 1,000 ms. The tool could also start ducking before the voice came in. These settings describe one authored example. [The Fracture implementation](https://www.gamedeveloper.com/audio/game-audio-theory-ducking#:~:text=VO_Story)

Listen separately to the start and end of the fade. If a line opens with the critical word, the player can miss it before the background gets quiet enough. If the background returns to full level between every pair of short phrases, it can surge up and down throughout the conversation. Quarles cautions that frequent or heavy ducking can draw attention to the mix. Recheck dialogue in the level after adding an encounter, especially if the original pass took place in a quiet stretch. [Pacing and concluding remarks](https://www.gamedeveloper.com/audio/game-audio-theory-ducking#:~:text=game%20pace)

## A listening test in Unreal Engine

Build a small listening room and disable subtitles for this test. Keep the game’s normal subtitle options available to players. Record three direction cues of equal length, placing the exit colour at the beginning, middle or end of each line. Ask listeners to walk toward the colour they heard, and let them answer “I couldn’t tell.” Rotate the cues so remembering the previous answer gives them no advantage.

1. **Establish a comparison.** In A, use the original mix. In B, keep the dialogue recording, position and level the same, and duck just music and ambience during speech. Fix the playback device, master volume and listener position. Trigger the same sound events in both versions so differences in concurrency cannot explain the result.
2. **Build the envelope.** Activate a dedicated Sound Mix in the room. When a line begins, set a volume override on the background Sound Class, applying it to child classes if needed. To try Quarles’s example, start with a linear gain of `10^(-9/20) ≈ 0.355` and a fade-in time of 0.5 seconds. Keep the pitch multiplier at 1. When the last line finishes or is cancelled, clear the override and interpolate back over one second. Track overlapping voice instances so the first line to finish cannot bring the background back early. [Activate a Sound Mix](https://dev.epicgames.com/documentation/en-us/unreal-engine/BlueprintAPI/Audio/PushSoundMixModifier) · [Set the override](https://dev.epicgames.com/documentation/unreal-engine/API/Runtime/Engine/UGameplayStatics/SetSoundMixClassOverride) · [Clear the override](https://dev.epicgames.com/documentation/en-us/unreal-engine/BlueprintAPI/Audio/ClearSoundMixClassOverride)
3. **Record the outcomes separately.** Count first-attempt answers for each keyword position. Ask whether listeners noticed the background pumping. Play a separate warning cue and ask them to raise a hand when they hear it. If the directions become easier to follow but the warning disappears, revisit grouping and routing. If listeners only miss the opening word, keep the target gain fixed and compare ducking at the start of the line with ducking slightly earlier.

The result applies to these three recordings, this room and this playback setup. Repeat the test in a quiet scene. An envelope that helped over loud machinery may pull attention toward a level change where the dialogue was already clear.
