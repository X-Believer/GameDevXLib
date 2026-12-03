---
title: "In Clocker, how does the music wait for the father to reach the spot where he ages?"
subtitle: "In a speech at Shanghai CGDC, a jar of salt posed a challenge in sound design: a piece of music had to keep up with the plot while also allowing players to pause and turn back."
kind: "行业报道"
group: "indienova · 中文开发者演讲"
year: "2019"
categories: ["industry", "design"]
sourceAuthors: ["一罐盐（Salt Sound Studio）"]
keywords: "Clocker, a salt can of game audio, interactive soundtrack, syncopation, layering, and narrative triggers for CGDC."
status: "作者演讲文字实录专题研读 · CGDC 2019《铸时匠》案例"
sources: [{"label": "A recording of the CGDC speech by Salt himself at the Cow Cuts event", "url": "https://cowlevel.net/article/2070929"}, {"label": "GameRes is a website that publishes original content, signed by Salt Sound Studio. The original source is marked as indienova.", "url": "https://www.gameres.com/852633.html"}, {"label": "indienova · Original article address of \"A Jar of Salt Speech\"", "url": "https://indienova.com/indie-game-development/salt-sound-studio-lecture/"}]
---

## Just playing a recorded video with music doesn't cut it.

In one ending of "Clocker," the father travels through the cracks of time, crossing mountain tops. His clothing and age change as he progresses. A jar of salt carries a voice with a distinct emotion that appears as the father ages. However, players can stop or turn back. If the story is played out in a linear manner from the beginning, the father might still appear young, and the song might have already been sung as time passes. [Autonomous CGDC Recordings by the Speaker, with the "Clocker" Case at the End](https://cowlevel.net/article/2070929)

## Write the moment when music should reach the player's state in the game

The team and the sound designer made various attempts, eventually dividing the entire piece of music into four parts and organizing them hierarchically. This approach allows for a flexible progression of the music, while also ensuring that emotional transitions correspond to changes in the father's state. The narrator did not disclose the complete middleware configuration used in this recording; in practice, it is more helpful to decide which narrative state qualifies to trigger the voiceover before choosing the crossfade duration. [Explanation of four segments and layering in the signed record](https://www.gameres.com/852633.html)

## Accept the same soundtrack using three different routes

In a self-made level, place a narrative moment that occurs only once. Record the sounds of moving at a constant speed, before triggering, for ten seconds, and then turning back after crossing the trigger point. On the first recording, check if there are any abrupt interruptions in the audio. On the second recording, combine the audio with the visual footage to ensure there are no premature or repeated emotional transitions. The two recordings may differ significantly. What is emphasized here is the sound-visual relationship in non-linear gameplay. This event took place at the Shanghai CGDC; the project documentation should include the name of this conference. [Indienova Live Recordings](https://indienova.com/indie-game-development/salt-sound-studio-lecture/)
