---
title: "Who Should Hear \"You Lost the Lead\" on a Tie for First?"
subtitle: "Compare the sets of leaders before and after scoring to turn a change in standings into a testable announcement condition."
kind: "课程对读"
group: "FPSMultiplayer · 计分系统"
categories: ["courses", "engine", "source"]
sourceAuthors: ["Stephen Ulibarri", "Shuyang Xing"]
keywords: "GameState: Ranking tied for first place; leader; state transition; scoreboard"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "Reconstructing the Set of Highest Scorers", "url": "https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Game/ShooterGameStateBase.cpp#L13-L48"}, {"label": "Exclusive lead and tie-breaking queries", "url": "https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Game/ShooterGameStateBase.cpp#L50-L62"}, {"label": "Broadcast between two states", "url": "https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Elimination/EliminationComponent.cpp#L139-L162"}, {"label": "Stephen Ulibarri · Course Public Catalog", "url": "https://www.udemy.com/course/ue5-first-person-shooter/"}]
---

Picture a match where player A leads player B by `3∶2`, and B equalizes on the next score. If a leaderboard keeps only a single first-place spot, the relative ordering of tied players determines who gets the audio cue. In a personal implementation, the code first gathers all top-scoring players and then models sole leadership and tied first place as separate states.

<span id="the-broadcast-depends-on-the-previous-ranking-list" aria-hidden="true"></span>
## Comparing Before and After the Leaderboard Update

Audio notifications rely on the previous leaderboard state rather than the post-score state alone. `GameState` sorts a copy of the player array in descending order of elimination score and places contiguous top scorers into `Leaders`. [Reconstructing the Set of Highest Scorers](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Game/ShooterGameStateBase.cpp#L13-L48) A "unique leader" exists only when `Leaders` has a single player, whereas a tie for first requires at least two players, including the player themselves. Retaining both player identity and top score makes it possible to compare outcomes across states. [Exclusive lead and tie-breaking queries](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Game/ShooterGameStateBase.cpp#L50-L62)

Before updating the leaderboard, the settlement logic captures the previous sole leader and whether the scoring player was previously tied, then refreshes the rankings. When B has just tied the score, it sets a tie flag; at the same time, because there is now no updated sole leader, the former sole leader A also receives a lost-lead notification. [Generating announcements from the old and new states](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Elimination/EliminationComponent.cpp#L139-L162) That treats "lost the lead" as losing exclusive first place, which should be checked with the presentation designer to see if players read the wording the same way.

<span id="three-scores-provide-a-sample-for-acceptance" aria-hidden="true"></span>
## Walking Through Three Scores for Acceptance

To trace how these states behave, start at `A=3` and `B=2`, let B catch up to tie, let B score again to take the lead, and finally let A catch up to tie once more. Recording the previous unique member, new unique member, tied members, and notification recipients at each step gives a concrete check on each transition.

If the copy requirement is that A should hear the cue only when actually behind, extra handling is needed whenever the former sole leader remains inside the new tied group. Sorting stability alone does not resolve that semantic difference.

<span id="read-position" aria-hidden="true"></span>
## Lecture Timestamps and Source Reference

When cross-checking this behavior, the lecture captions point to Chapter 09, Lesson 012 at `07:46` for the leaders collection and Lesson 013 at `03:26` for the tie check. The reference source is pinned to commit `eb646e5` in Shuyang Xing's learning repository.
