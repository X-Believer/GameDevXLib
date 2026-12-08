---
title: "Why Do Red and Blue Teams Drift After Players Join and Leave a Few Times?"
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

<span id="being-assigned-to-a-team-and-being-recorded-in-the-corresponding-roster-are-two-different-things" aria-hidden="true"></span>
## Separating Team Assignment from Roster Tracking

In Blaster, the server places each arriving player on the smaller team, so having a blue team member leave before the next player joins shows whether the balance rule is still reading a stale headcount. Tracing the GameMode login and logout paths clarifies what each side must track: assigning a player to a team and recording that player in the corresponding roster are two separate tasks.

PostLogin first checks whether the player is still on NoTeam. When assignment is needed, it compares the red and blue roster sizes, and this implementation chooses blue on a tie. It sets Team on PlayerState and adds the player to the matching roster; one value identifies a player's teammates, while the roster supplies the next head count. At match start, the game also walks PlayerArray and applies the same rule to unassigned players, with the initial NoTeam guard letting already assigned players pass safely through the second entry point. [Assigning a team on join](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/TeamsGameMode.cpp#L13-L34) · [Filling unassigned teams at match start](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/TeamsGameMode.cpp#L55-L80)

<span id="insert-exit-into-a-series-of-actual-operations" aria-hidden="true"></span>
## Testing a Departure Mid-Sequence and Verifying State

Suppose A, B, C, and D enter an empty room in sequence: under the current comparison rules, blue gets A and C while red gets B and D. When B then leaves, Logout should remove B from the red team so that after E joins, red is restored to D and E. If B is still counted, both teams appear to have two members, and E can be mistakenly assigned to the blue team. This sequence has been rechecked with an independent counting script and verifies the teaming rules rather than network transmission timing. [Personal Implementation · Removal from the List upon Departure](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/TeamsGameMode.cpp#L36-L53)

## What should the debug panel display?

For inspection, the recommendation is to print player identifiers, assigned teams, and the members of both arrays on the server in join order. Printing only player counts could miss cases where the same player is on both the red and blue teams, while looking only at character appearance could mix up material-switching issues with teaming logic. After checking the rosters, you can also actively trigger a match-start fill pass to confirm that existing members' teams are not reassigned. If score or skill balancing is added later, the team-selection strategy can be adjusted, though member updates at both ends still need to hold.

In Teams, Lesson 1 covers the team rosters around 07:57 (subtitles through 13:22). Lesson 2 covers team assignment and departure around 03:32, 08:00 and 11:46 (through 14:34).
