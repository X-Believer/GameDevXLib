---
title: "The Team Tag Is Correct—Why Does a Respawned Character Still Wear the Default Color?"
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

When a red team player falls in combat and respawns, the server roster still lists them on the red team, yet a remote client window renders the newly spawned character in the default material. Untangling this visual discrepancy starts with comparing the lifecycles of two distinct objects: `PlayerState` holds onto the player's team assignment, whereas the newly spawned Pawn owns its own mesh. The red appearance can only be applied to that new mesh once both pieces are ready.

<span id="long-term-state-two-arrival-orders" aria-hidden="true"></span>

## Long-Term State and Two Arrival Orders

In this setup, `Team` lives on `PlayerState`, while the character's material belongs to the active Pawn. After `SetTeam` writes the team value, it refreshes the character's appearance immediately if `GetPawn` can already retrieve the Pawn.

A remote client attempts the same visual update inside `OnRep_Team`. However, if the replicated team value arrives before the Pawn is ready on the client, that callback fires with no character mesh available to update. Furthermore, when a player respawns into a fresh Pawn, their underlying team assignment never actually changes. In this implementation, the character actively reads `Team` and sets its color the moment it acquires its `PlayerState`, giving a replacement character the chance to receive its full team appearance even without a team change event. [Setting Team and handling replication](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerState.cpp#L75-L92) [Rechecking when the Pawn acquires its PlayerState](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Character/BlasterCharacter.cpp#L573-L581)

<span id="which-two-materials-need-to-be-checked-together" aria-hidden="true"></span>

## Two Material References to Check Together

Looking inside `SetTeamColor`, the logic assigns both a normal material and a corresponding dissolve material for the red and blue teams, while the `NoTeam` branch falls back to the original normal material and selects the default dissolve material.

If a character displays the right team color while running around normally, only to abruptly shift to a different color during its exit sequence, these two material settings should be compared first. Because normal rendering and exit dissolves rely on separate references, a single screenshot can only confirm that one visual state looked right at a specific moment—it cannot prove on its own that `Team` replication succeeded across the board. [Personal Implementation: Normal State and Ablation Materials](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Character/BlasterCharacter.cpp#L746-L766)

<span id="eliminate-misjudgments-with-a-single-respawn" aria-hidden="true"></span>

## Eliminating Misjudgments with a Single Respawn

To isolate where the pipeline breaks down, log the player identifier, Pawn name, `Team` value, and final applied material side by side across two test windows:

1. Have the same player join a team first, then trigger a respawn without changing their team.
2. Compare the two logged entries that share the same player identifier but show a new Pawn name.
3. If the new Pawn successfully reads the red team value yet still renders with the default material, inspect the material configuration or the application entry point. If it returns `NoTeam`, continue investigating the initialization order between the Pawn and `PlayerState`.
4. Trigger the exit behavior separately to verify that both the normal and dissolve materials route into the expected team branches.

For reference against the original walkthrough, Lesson 3 of the *Teams* series covers per-team materials around 02:58–05:11 (with subtitles running through 19:04), while Lesson 4 examines dissolve materials and character initialization around 01:23, 07:50, and 08:55 (continuing through 15:48).
