---
title: "Racing Master Scanned a Real Track: How Do First-Time Drivers Nail the Corner?"
subtitle: "Starting from the track Q&A organized by NetEase's main planners, we integrated on-site data collection, visibility before turns, and touchscreen operations into the same test run."
kind: "开发者访谈"
group: "Unreal Engine · 网易游戏"
year: "2023"
categories: ["industry", "design"]
sourceAuthors: ["Epic Games"]
interviewees: ["孙小军", "张波", "崔磊"]
keywords: "Peak Speed Racing Master – NetEase Car Design: Track Readability, Routes, Autonomous Driving, Landmarks, Mobile Platform"
status: "文字访谈专题研读 · 赛道还原、车辆采样与移动操作"
sources: [{"label": "NetEase's \"Peak Speed\" team discusses track collection, routes, and operations", "url": "https://www.unrealengine.com/developer-interviews/racing-master-brings-authentic-racing-action-and-best-in-class-graphics-to-mobile-and-other-platforms?lang=zh", "interview": {"format": "Public Interview Text", "guest": "孙小军 / 张波 / 崔磊"}}]
---

<span id="the-person-driving-needs-answers-earlier-than-the-person-enjoying-the-scenery" aria-hidden="true"></span>

## Blind Spots at Driving Speed: Scan Accuracy Does Not Equal Readability

Standing at the apex to take reference photos makes the corner entrance, guardrails, and exit look completely clear. Put the camera back into the driver's seat at racing speed, however, and a single row of roadside trees can block the exit until the braking point has already passed. For *Racing Master*, the development team used drones, laser scanners, and photometers to capture real-world site data as their environmental baseline, while Lead Planner Sun Xiaojun summarized the track design requirements as being visible, accessible, and perceptible—setting first-entry route recognition as a primary goal so that every visual cue is verified inside the cockpit at driving speeds. [Track Restoration Q&A](https://www.unrealengine.com/developer-interviews/racing-master-brings-authentic-racing-action-and-best-in-class-graphics-to-mobile-and-other-platforms?lang=zh)

<span id="mistaking-the-route-and-failing-to-turn-into-the-right-bend-are-two-different-issues-that-require-separate-resolutions" aria-hidden="true"></span>

## Separating Failure Modes: Misreading the Line vs. Missing the Input

When a test run ends with a car running off the curb, two entirely different issues could be at play: the player either misread the curve's direction, or recognized the turn correctly but ran out of time to execute the input on a touchscreen. While the team tuned baseline vehicle parameters using manufacturer data and benchmarked handling and audio across real-world road surfaces, Producer Zhang Bo noted that the mobile version specifically simplified controls and added driving assistance. Lumping route-recognition errors together with execution failures in test metrics risks prompting developers to lower vehicle handling difficulty while leaving confusing intersections unaddressed. [Vehicle Feedback and Operation Platform Q&A](https://www.unrealengine.com/developer-interviews/racing-master-brings-authentic-racing-action-and-best-in-class-graphics-to-mobile-and-other-platforms?lang=zh)

<span id="mark-two-places-in-the-video-recording-of-the-first-trial-run" aria-hidden="true"></span>

## Playtest Proposal: Marking Two Timestamps to Isolate Bottlenecks

To evaluate first-run track readability, developers can recruit a player unfamiliar with the map and ask them to call out "left" or "right" the moment they recognize the upcoming turn. During video replay, the team records two distinct timestamps—when the player vocalizes the direction and when they initiate braking—before re-running the exact same vehicle and camera setup with adjustments made strictly to entrance landmarks or guardrail alignments. If the directional callout happens earlier after the visual tweak while braking remains delayed, the team has clear grounds to shift the next testing phase toward vehicle feedback or input assistance.
