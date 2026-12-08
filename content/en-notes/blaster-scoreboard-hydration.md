---
title: "Joining Mid-Match at Zero Before Jumping to Four: Where to Look First?"
subtitle: "Follow two initialization paths from the score in GameState to the HUD text, and use them to explain what appears on the first frame."
kind: "课程对读"
group: "Blaster · Teams"
categories: ["courses", "engine", "source"]
sourceAuthors: ["Stephen Ulibarri", "Shuyang Xing"]
keywords: "Blaster Teams Scores GameState HUD; Join Midway; Copy Score; OnRep Initialization; Snapshot"
status: "课程字幕与个人实现对读"
related: ["blaster-match-state-hud", "blaster-team-result-boundaries"]
sources: [{"label": "Personal Implementation · Team Score Copy Field", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Public/Game/BlasterGameState.h#L29-L46"}, {"label": "Personal Implementation · Score Changes and Notifications", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/BlasterGameState.cpp#L38-L76"}, {"label": "Personal Implementation · Control Initialization and Assignment", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L514-L548"}, {"label": "Personal Learning Repository · This chapter has been completed and submitted.", "url": "https://github.com/X-Believer/EOS_Learning_Blaster/commit/d98edf8b65d840ae3c6b5c9de4d5544174dd843c"}]
---

A player joins a team match when the red team already has three points, yet their HUD starts at zero—and then jumps straight to four when red scores again. Checking how the widget gets its initial value when it first appears, and comparing that against the later scoring update, helps narrow down the cause before assuming replication dropped an earlier event.

<span id="what-types-of-values-are-saved-for-the-game-state-and-interface" aria-hidden="true"></span>
## Compare GameState and HUD Values to Separate Initialization From Updates

While watching the match in a debugger, inspect the red team's score in `GameState` alongside the actual number shown on the HUD widget in the same window. If `GameState` already holds three points, trace what initializes the widget when it first appears; the next scoring event then gives you a separate update path to use as a baseline comparison.

The red and blue scores in `GameState` are replicated fields. After awarding points, the server tries to update its local HUD, while clients pass each score's current total to the controller inside their respective `OnRep` callbacks. Because of that, a display jumping from 0 to 4 can come from a completely ordinary notification writing 4 to the widget. Logging the `GameState` value and the actual widget text in the same window tells you which path to inspect based on whether they match. [Replicated team score fields](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Public/Game/BlasterGameState.h#L29-L46) · [Updating and notifying score changes](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Game/BlasterGameState.cpp#L38-L76)

<span id="what-happens-if-controls-arrive-later-than-copying" aria-hidden="true"></span>
## Test Panel Recreation and Initialization Order So Both Sequences Match

A practical check is to recreate the character overlay while Red is still at three points and see whether the recreated panel recovers the score right away. If it can read that existing value from `GameState` on creation, initial entry and widget recreation can share one initialization path, leaving later score events to push the updated total.

Suppose `InitTeamScores` initializes both sides' text to 0, while the function setting specific scores requires the HUD, panels, and text elements to already exist. Consider a hypothetical execution order deduced from individual code where the Red score-of-3 update arrives before the text is created, and the UI then initializes to the default 0 until a later update writes the total. That is an order deduced from the code rather than a bug that happens on every late join. [Personal Implementation · Control Initialization and Assignment](https://github.com/X-Believer/EOS_Learning_Blaster/blob/5d176c4a52ea1ef5a7e0a847c6c9b6acb74523b0/Source/Blaster/Private/Player/BlasterPlayerController.cpp#L514-L548)

<span id="both-sequences-should-produce-the-same-final-image" aria-hidden="true"></span>

## Both Orderings Should Produce the Same Display

To compare both orders, set up "panels ready first, then score updates" against "scores ready first, then panels created" using the same initial snapshot—such as Red 3, Blue 1—and verify that both windows show 3 to 1 until another point is scored. A straightforward improvement is to have panels read the current `GameState` when created and update the same controls when a replication notification arrives, giving latecomers a chance to see the right score even if nobody scores again. Related initialization and visibility notifications appear in Teams Lesson 6 around 11:14 and 17:48 (subtitles through 21:03), and the score-writing chain appears in Lesson 7 around 02:24 and 05:32 (through 07:40).
