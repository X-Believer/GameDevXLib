---
title: "Why notify the match that a player is leaving before closing their session?"
subtitle: "Follow the player's departure through match state, elimination, local notification and online session cleanup."
kind: "课程对读"
group: "Blaster · Returning to Menu"
categories: ["courses","engine","source"]
sourceAuthors: ["Stephen Ulibarri","Shuyang Xing"]
keywords: "Blaster ServerLeaveGame PlayerLeftGame OnLeftGame leaderboard respawn DestroySession"
status: "课程字幕与个人仓库对读"
related: []
sources: [{"label": "The character leave request and local notification", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/HUD/ReturnToMainMenu.cpp#L105-L132"}, {"label": "Removing a departing leader on the server", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/BlasterGameMode.cpp#L154-L167"}, {"label": "Choosing between respawn and local departure", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Character/BlasterCharacter.cpp#L662-L674"}, {"label": "Stephen Ulibarri's public course outline", "url": "https://www.udemy.com/course/unreal-engine-5-cpp-multiplayer-shooter/"}]
---

Consider a familiar multiplayer edge case: a player hits quit before the post-match result screen appears, their character vanishes from the level, yet their name lingers on the leaders list. This discrepancy happens because match logic treats "no longer participating in this match" and "closing the client session" as two distinct responsibilities. Simply switching the local interface back to the main menu only proves that the client changed screens; it does not confirm that the server has retired that player's match state.

<span id="which-state-suppresses-a-normal-respawn" aria-hidden="true"></span>

## Separating Ordinary Eliminations from Voluntary Departures

To ensure the match state is cleaned up before the session tears down, the exit sequence relies on an explicit state flag. When a player clicks the Return button, the menu first disables the button to prevent duplicate triggers, requests `ServerLeaveGame` through the character, and waits for a local leave notification. [The character leave request and local notification](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/HUD/ReturnToMainMenu.cpp#L105-L132)

Upon receiving the request, the authoritative GameMode removes the player from the leaders list and runs the character's elimination path with the leaving flag set. [Removing a departing leader on the server](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/BlasterGameMode.cpp#L154-L167) Once the elimination timer expires, the execution paths diverge: an ordinary elimination proceeds to request a respawn, whereas a locally controlled character marked as leaving broadcasts `OnLeftGame` instead. [Choosing between respawn and local departure](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Character/BlasterCharacter.cpp#L662-L674) Only after receiving this notification does the menu move forward to destroy the online session.

<span id="compare-two-ways-of-leaving-the-field" aria-hidden="true"></span>

## Verification Checks Along the Call Sequence

To validate that both exit paths behave properly across transition boundaries, we propose a set of regression checks modeled directly on this call sequence. Have the same player undergo an ordinary elimination followed by a voluntary departure, and trace how the system handles each phase:

> Start with the test player far enough ahead to remain on the leaders list after an ordinary elimination. For the missing-Pawn case, keep the PlayerController valid.

* **Phase 1 (Ordinary elimination and respawn):** Verify that the player stays on the server's leaders list, no local leave notification fires, and the client is not kicked back to the main menu.
* **Phase 2 (Voluntary departure):** Confirm that the server removes the player from the leaders list, avoids spawning a replacement character when the timer ends, and fires both the local leave notification and the session-destroy request once.
* **Loading transition gap:** Test how the menu behaves when no suitable pawn exists during a loading transition, ensuring the Return button recovers properly if the request cannot be dispatched.

<span id="where-to-follow-along" aria-hidden="true"></span>

## Following Along in the Course

If you want to cross-reference these call paths with the source implementation, check More Multiplayer Features: lesson 2 covers the leave game flow (captions through 18:55), and lesson 3 walks through the leave completion notification near the 11:00 mark (captions through 32:01).
