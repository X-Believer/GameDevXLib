---
title: "How Haunt Distinguishes Walking from Aiming a Flashlight"
subtitle: "Put gestures back into their original context to measure false triggering and missed recognition. Dewi Tanner's Kinect project review provides a small experiment where you can try again."
kind: "行业报道"
group: "Game Developer · 开发复盘"
year: "2012"
categories: ["industry", "design"]
sourceAuthors: ["Dewi Tanner"]
keywords: "Haunt NanaOnSha Kinect Gesture Input Intent Interaction Context Usability"
status: "开发成员复盘专题研读"
sources: [{"label": "Dewi Tanner · 2012년 6월/7월에 처음 발표된 글, 2024년에 다시 게재됨. 관련 내용은 \"Modularized approach to Kinect scanning\"을 참조하십시오.", "url": "https://www.gamedeveloper.com/design/classic-postmortem-nanaonhas-haunt-2012"}]
---

In Haunt, a Kinect-driven haunted-house adventure, players move through rooms while using their body to aim an on-screen flashlight. Even when the intent is only to sweep light across a doorway, the body can lean in the same direction, requiring the team to separate movement cues from aiming cues and make the response immediately visible.

<span id="a-waving-hand-might-be-doing-two-completely-different-things" aria-hidden="true"></span>

## Checking Only the Actions Needed in Context

Standing upright involves natural shifts in center of gravity, and walking brings arm swing along with it. If a system tries to pick one answer out of many gestures on every frame, ordinary movement can easily trigger unintended actions. To avoid that, the Haunt team narrowed many interactions to the current situation, checking only the actions relevant right then and showing players what the system accepted—an approach the developers linked to misrecognition issues in earlier motion-controlled games. [Review of the input module by the development team](https://www.gamedeveloper.com/design/classic-postmortem-nanaonhas-haunt-2012)

<span id="why-can-walking-and-lighting-be-done-simultaneously" aria-hidden="true"></span>

## Why Navigation Allows Dual Input, and How to Log Opposite Errors

Navigation is an exception highlighted in the postmortem. Because foot and knee cues drive forward movement while arm cues point the flashlight, the two signal streams come from distinct parts of the body. Even so, walking motion thresholds still take careful tuning, and the team also experimented with having the camera steer around corners automatically; this does not remove every difficulty, but it shows that allowing simultaneous input requires a clear rationale around what separates the two intents. [Walking Navigation and Flashlights](https://www.gamedeveloper.com/design/classic-postmortem-nanaonhas-haunt-2012)



## Document two opposite errors separately

> The developers refer to these two recognition errors as *false positives* and *false negatives* in the postmortem.

For a prototype, three test clips help separate opposite failure modes: turning the flashlight while standing, walking in place while holding the aim direction steady, and shifting stance naturally. Having testers state their intent first makes it easier to see whether the character matches it—moving forward when only aiming to light is a misclick, whereas stepping clearly while staying put is an oversight. Raising a threshold can reduce misclicks while risking more oversights, so it helps to decide which input the current room stresses before adjusting, then retest with the same clip set; the same check applies to overloaded controller inputs, especially when one button both triggers interaction and changes character state.
