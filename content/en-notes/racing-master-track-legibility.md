---
title: "How does Racing Master teach a newcomer to turn into a real-world corner?"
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

## The person driving needs answers earlier than the person enjoying the scenery.

Standing at the bend, the entrance, guardrails, and exit are all clearly visible. Putting the camera back in the driving position, a row of trees along the road might block the exit. By the time the bend is fully seen, the braking point has already been missed. The main planner, Sun Xiaojun, summarized the track requirements as being visible, accessible, and perceptible, and aimed to ensure that the first-time track entry allows for route recognition. The team used drones, laser scanners, and photometers to collect on-site data, which provided a real-world basis for the information; which clues can still be read at driving speeds need to be verified inside the vehicle. [Track Restoration Q&A](https://www.unrealengine.com/developer-interviews/racing-master-brings-authentic-racing-action-and-best-in-class-graphics-to-mobile-and-other-platforms?lang=zh)

## Mistaking the route and failing to turn into the right bend are two different issues that require separate resolutions.

The team adjusted the vehicle's parameters based on data from the factory, and also compared control and sound effects through real-world tests on different road surfaces. Producer Zhang Bo also mentioned that the mobile version has simplified operations and provided additional assistance. A sudden rush out of the curb may be due to a player misunderstanding the curve, or they might know which turn to take but not have enough time to execute the action on the screen. If both types of failures are combined for statistics, it's easy to reduce the difficulty of the vehicle while also creating confusing intersections. [Vehicle Feedback and Operation Platform Q&A](https://www.unrealengine.com/developer-interviews/racing-master-brings-authentic-racing-action-and-best-in-class-graphics-to-mobile-and-other-platforms?lang=zh)

## Mark two places in the video recording of the first trial run

Find a player who has never played this game, and ask them to say "left" or "right" when they see the direction. Record the moment they said the direction and the moment they started braking during the replay. Then, run the same game with the same vehicle and seat, but adjust the landmarks or barriers near the entrance. If the recognition of the moment is earlier but the braking is still late, there is reason to shift the next test to vehicle feedback or input assistance.
