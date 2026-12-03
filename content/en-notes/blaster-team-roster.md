---
title: "Why do the red and blue teams grow uneven as players come and go?"
subtitle: "Trace team assignment on join, unassigned players at match start and departure to predict the roster in a five-player room."
kind: "课程对读"
group: "Blaster · Teams"
categories: ["courses", "engine", "source"]
sourceAuthors: ["Stephen Ulibarri", "Shuyang Xing"]
keywords: "Blaster Teams GameMode PostLogin Logout Players' Units PlayerState List Balance"
status: "课程字幕与个人实现对读"
related: []
sources: [{"label": "Personal Implementation · First Team Join", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/TeamsGameMode.cpp#L13-L34"}, {"label": "Personal Implementation · Removal from the List upon Departure", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/TeamsGameMode.cpp#L36-L53"}, {"label": "Personal Implementation · Initial Placement for Unassigned Players", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/TeamsGameMode.cpp#L55-L80"}, {"label": "Personal Learning Repository · This chapter has been completed and submitted.", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/commit/d98edf8b65d840ae3c6b5c9de4d5544174dd843c"}]
---

It seems like a simple rule for new players to join teams with fewer members. However, if players who have left the game still remain on the list, the more strictly this rule is enforced, the more it deviates from the actual number of players. By placing the processes of joining and leaving in the server-side GameMode, Blaster can verify this information over the player's lifecycle.

## Being assigned to a team and being recorded in the corresponding roster are two different things.

PostLogin first checks whether the player is still on NoTeam. When assignment is needed, it compares the red and blue roster sizes. This implementation chooses blue on a tie. It sets Team on PlayerState and adds the player to the corresponding roster. One value identifies a player's teammates, while the roster supplies the next head count. At match start the game walks PlayerArray and applies the same rule to unassigned players. The initial guard lets an already assigned player pass safely through the second entry point. [Assigning a team on join](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/TeamsGameMode.cpp#L13-L34) · [Filling unassigned teams at match start](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/TeamsGameMode.cpp#L55-L80)

## Insert exit into a series of actual operations

Let A, B, C, and D enter the empty room in sequence. According to the current comparison rules, the blue team has A and C, while the red team has B and D. At this point, B leaves, and Logout should remove B from the red team. After E joins, the red team is restored to D and E. If B is still counted, both teams will appear to have only two members, and E might be mistakenly assigned to the blue team. This sequence has been rechecked using an independent counting script. The verification is related to the teaming rules, and does not depend on the timing of network transmission. [Personal Implementation · Removal from the List upon Departure](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/TeamsGameMode.cpp#L36-L53)

## What should the debug panel display?

It is recommended to print the player identifiers, the teams they are assigned to, and the members of the two arrays on the server in order of joining. Printing only the number of players would overlook cases where the same person is on both the red and blue teams. Focusing solely on the character's appearance would mix up issues related to material switching with those related to teaming. Finally, actively trigger a restart to ensure that the original members' teams are not reassigned. When balancing scores or skill levels, the strategy for selecting teams can be adjusted. It is still necessary for the members at both ends to maintain their roles.

In Teams, Lesson 1 covers the team rosters around 07:57 (subtitles through 13:22). Lesson 2 covers team assignment and departure around 03:32, 08:00 and 11:46 (through 14:34).
