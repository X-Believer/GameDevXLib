---
title: "When players tie for first, who should hear the announcement that they lost the lead?"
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

A leads by a margin of 3∶2 over B; B attempts to equalize the score next. If the leaderboard only retains one first-place winner, the order of players with the same score will determine the prompt sound. The personal implementation first collects all the highest-scoring players, then distinguishes between winners and tied players as separate states.

## The broadcast depends on the previous ranking list.

The GameState sorts the player array copies in descending order of elimination scores, placing those with the highest scores together in the Leaders. There can be exactly one "unique leader," while a tie for first place requires at least two players, including oneself. This way, both the player identity and the highest score can be used to compare outcomes across different situations. [Reconstructing the Set of Highest Scorers](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Game/ShooterGameStateBase.cpp#L13-L48) [Exclusive lead and tie-breaking queries](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Game/ShooterGameStateBase.cpp#L50-L62)

Before updating the leaderboard, the code captures the previous sole leader and whether the scoring player was tied. If B has just tied, it sets the tie flag. The previous sole leader, A, also receives a lost-lead notification because the updated sole leader is now absent. Here, “lost the lead” means losing **exclusive** first place. Check with the presentation designer whether players will read that wording the same way. [Generating announcements from the old and new states](https://github.com/X-Believer/Learning_FPSMultiplayer/blob/eb646e5115ed4589b02d00f47c85a29f0815a82f/Source/FPS/Private/Elimination/EliminationComponent.cpp#L139-L162)

## Three scores provide a sample for acceptance

Starting with A=3 and B=2, let B catch up to A, then overtake A, and finally let A catch up to B again. Record the old unique member, new unique member, tied members, and notify recipients for each step. If the requirement is that A should only be notified when they are truly behind, additional handling is needed when the old leader is still in the new tied group. The sorting stability cannot resolve this semantic difference.

## read position

Chapter 09, Lesson 012 tracks the set of leaders at 07:46. Lesson 013 tests a tie at 03:26. The source is pinned to eb646e5 in Shuyang Xing's learning repository.
