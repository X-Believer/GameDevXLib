---
title: "The Father in Clocker Hasn't Reached Old Age Yet—How Does the Score Wait for Him?"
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

<span id="just-playing-a-recorded-video-with-music-doesnt-cut-it" aria-hidden="true"></span>

## Making the Music Pause at the Father's Pace

Picture a hillside sequence in an ending of Clocker where the father walks through a rift in time, his clothing and age shifting more dramatically the farther he goes. The intent is for the vocal to come in as he ages, yet the player can stop at any moment or walk back. If the music simply plays straight through from a smooth playthrough capture, the song can already be singing about time passing while the father is still standing where he was. [Autonomous CGDC Recordings by the Speaker, with the "Clocker" Case at the End](https://cowlevel.net/article/2070929)

<span id="write-the-moment-when-music-should-reach-the-players-state-in-the-game" aria-hidden="true"></span>

## Tying Musical Progress to Game State, Then Testing Across Three Routes

To handle that mismatch in non-linear movement, the team and the sound designer tried multiple approaches before splitting the full track into four parts and organizing them hierarchically. That structure gives the music room to stretch or hold while keeping emotional shifts aligned with changes in the father's state. The narrator did not disclose the complete middleware configuration in this recording, and in practice it helps more to decide which narrative state qualifies to trigger the vocal before choosing a crossfade duration. [Explanation of four segments and layering in the signed record](https://www.gameres.com/852633.html)

<span id="accept-the-same-soundtrack-using-three-different-routes" aria-hidden="true"></span>

## Test the Same Cue Against Three Routes


Once that setup is in place, you can build a self-made level with a narrative moment that occurs only once, then record audio across three routes: moving at a constant speed, waiting ten seconds before triggering, and turning back after crossing the trigger point. On the first pass, listen purely for abrupt audio interruptions; on the second pass, pair the audio with the visual footage to check for premature or repeated emotional transitions. The two passes can turn out completely different, since the focus here is the sound-visual relationship in non-linear gameplay. This talk took place at Shanghai CGDC, and the conference name should stay in the project documentation. [Indienova Live Recordings](https://indienova.com/indie-game-development/salt-sound-studio-lecture/)
