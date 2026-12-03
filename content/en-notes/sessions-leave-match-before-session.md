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

A player leaves before the result screen. Their character disappears, but their name remains in the leaders list. Switching to the main menu only proves that the client changed screens. The match must also retire its player state where appropriate.

## Which state suppresses a normal respawn?

The menu disables Return, requests `ServerLeaveGame` through the character, and waits for a local leave notification. The authoritative GameMode removes the player from the leaders list and runs the character's elimination path with the leaving flag set. When the timer ends, an ordinary elimination can request a respawn; a locally controlled character marked as leaving instead broadcasts `OnLeftGame`. Only then does the menu proceed to destroy the online session. [The character leave request and local notification](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/HUD/ReturnToMainMenu.cpp#L105-L132) · [Removing a departing leader on the server](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/BlasterGameMode.cpp#L154-L167) · [Choosing between respawn and local departure](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Character/BlasterCharacter.cpp#L662-L674)

## Compare two ways of leaving the field

Have the same player undergo an ordinary elimination and respawn, then voluntarily leave. Trace the server's leaders list, any respawn request, the local leave notification and the number of session-destroy requests. The ordinary elimination should keep the player in the match; the voluntary departure should avoid spawning a replacement. Also check whether the button recovers if no suitable pawn exists during a loading transition. These are proposed checks based on the call sequence.

## Where to follow along

In *More Multiplayer Features*, lesson 2 covers the leave path (captions through 18:55), and lesson 3 covers leave completion near 11:00 (through 32:01).
