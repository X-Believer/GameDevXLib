---
title: "Why Does Tingyou Jianghu Let New Players Listen Through Before Making a Move?"
subtitle: "From Yang Jun's speech, we can see how turn-based gameplay, text reading speed, and character voiceovers collectively determine the pace of an auditory RPG."
kind: "行业报道"
group: "一席 · 开发者演讲"
year: "2023"
categories: ["industry", "design"]
sourceAuthors: ["杨军"]
keywords: "Listening to the World of Games: Yang Jun – Barrier-Free, Audible Games, Turn-Based, Auditory Games, Character Voice Acting, TTS, Screen Reading, Martial Arts"
status: "中文演讲文字稿专题研读 · 游戏选型与声音表演"
sources: [{"label": "Yang Jun · \"Play Games with Eyes Closed\" Script, Game Selection, and \"Sound is the Art of Imagination\"", "url": "https://yixi.tv/h5/speech/1183/"}]
---

When a duel begins in a visual game, a sighted player can glance at the screen and take in the opponent's status, the action menu, and the damage from the previous strike all at once, whereas players relying on audio receive every piece of information sequentially over time. As Yang Jun recalled, when his team built *Tingyou Jianghu*, a web-based role-playing game for blind players, they chose a familiar martial arts setting and turn-based combat specifically so players could first parse what had just happened before deciding what to do next. [The themes and turn-based selection in a script](https://yixi.tv/h5/speech/1183/)

<span id="give-time-for-decisions-to-be-made-that-is-the-job-of-the-combat-system-itself" aria-hidden="true"></span>

## Placing Moves, Outcomes, and Player Choices at Clear Time Points

Dumping every battle update at once causes audio cues to blur together along the timeline, leaving newcomers unable to read the state of the fight. Structuring combat around alternating turns is how the combat system itself carves out room for decision-making: only when the opponent's move, the resulting impact, and the prompt for the player's own choice sit at distinct, clear time points does a player have a real chance to follow the progression of a battle.

<span id="those-who-can-read-quickly-are-also-worthy-of-hearing-a-real-characters-story" aria-hidden="true"></span>

## Separating Menu Browsing Efficiency from Character Storytelling

While combat demands clean pacing, stepping into a martial arts world also requires characters that feel alive. During his presentation, Yang Jun played side-by-side examples of high-speed machine speech and acted character voices, noting that although experienced screen-reader users can comprehend text at rapid speeds, reading out a newly introduced character with the same synthesized voice easily flattens the figure in the story. To solve this, the team brought the voice actors for each character together to record their dialogue and layered in sound effects reflecting each character's personality, addressing two separate auditory needs: speed and efficiency when scanning battle menus, versus sensing the relationship between two people through voice. ["The Art of Imagination through Sound" section](https://yixi.tv/h5/speech/1183/)

<span id="record-a-round-of-combat-and-ask-players-to-repeat-three-pieces-of-information" aria-hidden="true"></span>

## Testing Information Order and Voice Clarity with a Short-Turn Prototype

To test whether this listen-first combat flow holds up in practice, a team can record a short turn with original dialogue following the sequence "Opponent's move — hit result — my turn," let participants select their action whenever they feel ready, and then ask them to recall who just hit whom and who else can still act. Building a second prototype that lets players replay the previous action makes it possible to track exactly where re-listening happens most often; by inviting players experienced with screen readers and letting them use their preferred speaking speed, developers can pinpoint whether friction comes from sentence structure, interaction delays, or voices that are hard to tell apart.
