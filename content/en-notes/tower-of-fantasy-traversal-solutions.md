---
title: "When a Single Weapon Lets Players Traverse the Map in Tower of Fantasy, How Should Level Designers Evaluate That Shortcut?"
subtitle: "Producer Kee Zhang discusses how sources and weapons contribute to map puzzles. When designing, it's important to clearly define the conditions that players must meet before deciding which paths are allowed."
kind: "开发者访谈"
group: "Unreal Engine · 幻塔工作室"
year: "2023"
categories: ["industry", "design"]
sourceAuthors: ["Mike Williams"]
interviewees: ["Kee Zhang"]
keywords: "Tower of Fantasy: Source Engine, Jetpacks, Clawarms, System Design, Open World, Exploration, Multiple Solutions, Levels"
status: "文字访谈专题研读 · 地图属性交互与源器问答"
sources: [{"label": "Mike Williams Interview · Interactive Items in Maps and Source Tools", "url": "https://www.unrealengine.com/developer-interviews/tower-of-fantasy-leverages-unreal-engine-to-bring-open-world-action-to-mobile-pc-and-playstation?lang=zh-CN", "interview": {"format": "Public Interview Text", "guest": "Kee Zhang"}}]
---

In open-ended game systems, the tools sitting in a player's inventory frequently rewrite how they interact with the environment. For level designers working on *Tower of Fantasy*, deciding whether a shortcut carved out by a weapon or relic should count as a valid clear requires breaking down system interactions, instructional goals, and trigger logic.

<span id="the-same-mechanism-but-the-verbs-in-the-players-backpack-are-different" aria-hidden="true"></span>

## Movement Verbs in the Inventory and Systemic Solutions

Faced with the exact same environmental mechanism, different players carry a completely different set of action verbs in their inventory. According to producer Kee Zhang, the development team assigned various natural properties to interactive objects in the world and built reactions between those properties. At the same time, equipped weapons and source devices grant characters extra capabilities such as movement—players can climb to the top of a mountain and use a jetpack to glide directly above a boss, and some weapon skills can even be repurposed as travel tools. [Two Q&A Sessions on Map Design, Source Tools, and Weapons](https://www.unrealengine.com/developer-interviews/tower-of-fantasy-leverages-unreal-engine-to-bring-open-world-action-to-mobile-pc-and-playstation?lang=zh-CN) Once an open system permits multiple ways to bypass standard routes, the core question for designers becomes determining which arrival methods the level logic should officially recognize.

<span id="describe-learning-opportunities-using-outcomes-and-pathways" aria-hidden="true"></span>

## Separating Outcome Objectives from Pathway Learning

Evaluating whether a shortcut is valid requires looking past the final objective text to examine the learning opportunity built into the path itself. Consider a fictional scenario used here to illustrate the design logic (as the original interview focused broadly on the multiple solutions enabled by open systems): a quest asks the player to light a beacon on the opposite bank, where one route involves lowering a bridge and another allows gliding down from a high vantage point.

* **Testing terrain observation:** If the level is meant to test how well players read elevation and surrounding terrain, both crossing the bridge and gliding from above are valid approaches.
* **Teaching core mechanics:** If that specific stretch is responsible for teaching new players how to operate winches, letting them glide straight to the other side means subsequent levels may assume they have mastered a skill they never actually learned.

Even though both versions of this hypothetical task are labeled "lighting beacons," their underlying acceptance criteria differ significantly.

<span id="find-the-accidentally-dead-precondition-using-two-copies-of-the-save-file" aria-hidden="true"></span>

## Using Two Save Files to Catch Implicit Prerequisites

To preserve the joy of discovering shortcuts without breaking quest progression, designers can run comparative tests to catch hardcoded script prerequisites. The workflow relies on preparing two separate save files: one limited to basic character movement, and another equipped with the displacement tool. Testers enter the endpoint from both sides, attempt to trigger the objective, leave and re-enter the zone, and then verify whether rewards distribute properly and the next dialogue sequence triggers.

If testing reveals that a player who glided across must still backtrack to the bridge after landing just to trip a mechanism, the team should record exactly which trigger carries that implicit prerequisite. Running this check lets players enjoy finding clever shortcuts while making it clear which mandatory lessons must sit along bottlenecks that every route passes through.
