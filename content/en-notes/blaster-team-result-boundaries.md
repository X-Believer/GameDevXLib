---
title: "Why Do 0–0 and 2–2 Show Different Announcements Even When Both Are Ties?"
subtitle: "Test Blaster's end-of-match rules, announcement conditions and text against four scores that reach different branches."
kind: "课程对读"
group: "Blaster · Teams"
categories: ["courses", "engine", "source"]
sourceAuthors: ["Stephen Ulibarri", "Shuyang Xing"]
keywords: "Blaster Teams Cooldown Announcement Score Draw Win Loss Settlement Boundary"
status: "课程字幕与个人实现对读"
related: ["blaster-scoreboard-hydration"]
sources: [{"label": "Personal Implementation · Choosing Team or Individual Results at Settlement", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L783-L796"}, {"label": "Order of Determination for Team Scores in Personal Implementation", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L835-L858"}, {"label": "Personal Learning Repository · This chapter has been completed and submitted.", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/commit/d98edf8b65d840ae3c6b5c9de4d5544174dd843c"}]
---

Picture a Blaster match wrapping up with neither team on the board. At 0–0, some teammates may look for a draw message while others expect the screen to read No Winner. Both labels compete for that same scoreline, and whichever condition the code checks first determines what players actually see. Comparing that case against a 2–2 finish helps reveal whether the check order matches the intended announcement.



## First, determine what kind of competition this is.

During cooldown, the controller retrieves `GameState` and the local `PlayerState`. For an individual match, it builds the announcement text from the list of leaders; for a team match, it compares the two team totals. Once the code picks the matching rule, it hands the resulting text over to the same announcement widget. If a team match unexpectedly displays an individual player's name, checking which branch produced the string is a practical first step. [Choosing a team or individual result](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L783-L796)

<div id="four-groups-of-fractions-are-sufficient-to-cover-the-design-decisions-here" class="section-alias"></div>



## Four score pairs cover the outcome rules

Four boundary score pairs are enough to test how these outcome rules behave. Looking at a zero-zero tie, a non-zero tie, and a single-point win on each side makes it clear how checking double zeros ahead of equality shapes the wording shown to players.

| Red Team | Blue Team | Results obtained through personal implementation |
| --- | --- | --- |
| 0 | 0 | No one wins |
| 2 | 2 | Draw between the two teams |
| 1 | 0 | Red Team Won |
| 0 | 1 | Blue Team wins |

These table outputs were verified using independent scripts. Because a 0–0 score satisfies both the double-zero condition and the equality condition, checking double zeros first lets the implementation surface a more specific outcome message. If you want a scoreless stalemate to be announced as a draw instead, updating that row's result and its accompanying copy gives the team a concrete way to debate the rule trade-off. [Order of Determination for Team Scores in Personal Implementation](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L835-L858)

<span id="which-premise-would-change-with-a-fractional-score" aria-hidden="true"></span>

## Copying Floating-Point Scores into Integers Changes Assumptions Under Half Points

This function copies each floating-point score from `GameState` into a local integer variable before running comparisons. Because the current scorer increments by 1 point at a time, whole-number examples line up with how the game plays today. If half points are introduced later, a 0.5 to 0 score becomes 0 to 0 after integer conversion. That representation shift can alter who wins even when the scoreboard already renders the decimals properly. When extending the scoring rules, adding two test cases—red 0.5 versus blue 0 and red 1 versus blue 0.5—helps verify that the outcome logic, announcement text, and display rounding stay aligned.

In Teams, Lesson 8 covers team scoring around 10:18–16:18. The subtitles end at 20:01. The original implementation and this article's four boundary inputs are presented separately. Half points are a proposed rule extension for this exercise.
