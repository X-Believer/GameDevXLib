---
title: "The team assignment is correct. Why does the respawned character still wear the default colors?"
subtitle: "Trace team assignment, replication notifications and Pawn initialization to see how a replacement character acquires the right appearance."
kind: "课程对读"
group: "Blaster · Teams"
categories: ["courses", "engine", "source"]
sourceAuthors: ["Stephen Ulibarri", "Shuyang Xing"]
keywords: "Blaster Team PlayerState OnRep Pawn Respawn Material Dissolve Team Color"
status: "课程字幕与个人实现对读"
related: ["blaster-team-roster"]
sources: [{"label": "Personal Implementation · Team Settings and Copying callback", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerState.cpp#L75-L92"}, {"label": "Personal Implementation · Pawn: After obtaining the player's status, further checks are performed.", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Character/BlasterCharacter.cpp#L573-L581"}, {"label": "Personal Implementation: Normal State and Ablation Materials", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Character/BlasterCharacter.cpp#L746-L766"}, {"label": "Personal Learning Repository · This chapter has been completed and submitted.", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/commit/d98edf8b65d840ae3c6b5c9de4d5544174dd843c"}]
---

The server list clearly indicates that one player belongs to the Red Team, but in another window, after respawn, he is wearing the default material. Changing the teaming rules may not be helpful at this point. It's better to ask separately: Which object stores the Team information, and which object actually owns this grid?

## Long-term state, two arrival orders

PlayerState stores Team, while the character material belongs to the current Pawn. After SetTeam writes the value, it refreshes the appearance immediately if GetPawn can already retrieve the character. A remote client attempts the same update in OnRep_Team. If the team arrives before the Pawn, there is no character to update. This implementation also reads Team and sets the color when the character acquires its PlayerState. A replacement character can therefore receive the correct appearance even if the team never changed. [Setting Team and handling replication](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerState.cpp#L75-L92) · [Rechecking when the Pawn acquires its PlayerState](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Character/BlasterCharacter.cpp#L573-L581)

## Which two materials need to be checked together?

SetTeamColor assigns normal materials for red and blue, as well as corresponding ablation materials. The colors during normal running are correct, but when leaving the stage, they suddenly change to another color. It's necessary to compare these two settings first. The NoTeam branch uses the original normal material and selects the default ablation material. Therefore, screenshots can only prove a certain performance at a specific moment; it's difficult to determine whether the Team replication is correct based on just one frame. [Personal Implementation: Normal State and Ablation Materials](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Character/BlasterCharacter.cpp#L746-L766)

## Eliminate misjudgments with a single respawn

Record the player's identifier, Pawn name, Team, and the final applied material in two windows. First, have the same player form a team, then let them respawn. Compare the two lines with the same player identifier but a changed Pawn. If the new Pawn is assigned to the red team but still displays the default material, check the material configuration or application entry. If it returns "NoTeam", continue to check the initialization order. It is recommended to play the exit behavior separately to ensure that both materials use the correct branches.

In Teams, Lesson 3 covers per-team materials around 02:58–05:11 (subtitles through 19:04). Lesson 4 discusses the dissolve material and character initialization around 01:23, 07:50 and 08:55 (through 15:48).
