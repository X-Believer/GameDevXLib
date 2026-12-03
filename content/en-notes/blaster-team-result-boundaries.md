---
title: "Why do a 0–0 draw and a 2–2 draw produce different announcements?"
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

The rule "If both red and blue teams score the same number of points, it is declared a draw" sounds natural. However, for a match where neither team scores any points, designers might prefer to announce "No winner". Both rules accept some similar inputs, and the order of judgment directly determines what players see.

## First, determine what kind of competition this is.

During cooldown, the controller obtains GameState and the local PlayerState. In an individual match, it builds the announcement from the list of leaders. In a team match, it compares the two team totals. The code chooses the applicable rule, then passes its text to the same announcement widget. If a team match unexpectedly announces a player's name, first check which branch produced that text. [Choosing a team or individual result](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L783-L796)

## Four groups of fractions are sufficient to cover the design decisions here

| Red Team | Blue Team | Results obtained through personal implementation |
| --- | --- | --- |
| 0 | 0 | No one wins |
| 2 | 2 | Draw between the two teams |
| 1 | 0 | Red Team Won |
| 0 | 1 | Blue Team wins |

This result indicates that the calculations were performed using independent scripts. A tie of 0-0 satisfies both "double zero" and "equality" conditions. The system first checks for double zeros, allowing it to convey a more specific conclusion to players. If you wish to maintain a stalemate where no team scores, it is possible to modify this line of the result and the accompanying description to allow the team to discuss the rules accordingly. [Order of Determination for Team Scores in Personal Implementation](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L835-L858)

## Which premise would change with a fractional score?

This function copies each floating-point score from GameState into a local integer before comparing the scores. The current scorer adds 1 point at a time, so the integer examples match the game. If half points are added later, a score of 0.5 to 0 becomes 0 to 0 after conversion. The comparison can change the winner even when the scoreboard shows the correct decimals. Add two test cases, red 0.5 versus blue 0 and red 1 versus blue 0.5, to check that the rules, announcement and display rounding agree.

In Teams, Lesson 8 covers team scoring around 10:18–16:18. The subtitles end at 20:01. The original implementation and this article's four boundary inputs are presented separately. Half points are a proposed rule extension for this exercise.
