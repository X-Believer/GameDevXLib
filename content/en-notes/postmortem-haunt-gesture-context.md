---
title: "How does Haunt tell walking apart from raising a flashlight?"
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

Haunt is a haunted-house adventure controlled with Kinect. You move through rooms and aim the on-screen flashlight with your body. Even when you only mean to sweep the beam across a doorway, you may lean in the same direction. The team had to decide which bodily movements signalled walking and which signalled aiming, then make the result immediately visible.

## A waving hand might be doing two completely different things

When a person stands upright, their center of gravity changes, and their arms also swing as they move. If the system is required to guess one answer from many gestures for each frame, simple actions can easily trigger commands that the player does not intend to perform. The team behind Haunt has limited many interactions to the current situation, only checking the actions needed at that moment, and then letting the player see what the system has accepted. The developers associate this organizational approach with the misidentification they encountered in earlier motion-sensing games. [Review of the input module by the development team](https://www.gamedeveloper.com/design/classic-postmortem-nanaonhas-haunt-2012)

## Why can walking and lighting be done simultaneously?

Navigation is an exception in postmortem. The system can use the feet and knees to guide movement, while using the arms to point at the flashlight; these two sets of signals come from different body parts. It still requires careful adjustment of the movements needed for walking, and the team has also tried to make the camera automatically avoid corners. This does not eliminate all challenges, but it illustrates that there needs to be a specific reason to allow simultaneous input: how are these two intentions distinguished from each other? [Walking Navigation and Flashlights](https://www.gamedeveloper.com/design/classic-postmortem-nanaonhas-haunt-2012)

## Document two opposite errors separately

Please record three actions for the prototype: turning a flashlight while standing, walking in place while maintaining the lighting direction, and adjusting the standing posture naturally. Have the tester first describe the intended action, and then check if the character performs it. Moving forward while only aiming to illuminate is considered a misclick; standing still while making steps is considered an oversight. Increasing the threshold may reduce the former cases, or increase the latter cases. Before making adjustments, determine which input type the current room will test, and then retest with the same set of actions. This method also applies to complex controller operations, especially when the same button can trigger both interactions and propel the character.
