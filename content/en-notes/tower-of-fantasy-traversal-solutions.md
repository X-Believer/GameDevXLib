---
title: "A Tower of Fantasy weapon lets players cross the map. How should designers evaluate the shortcut?"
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

## The same mechanism, but the verbs in the player's backpack are different.

Producer Kee Zhang said that the team has given interactive objects in the world various natural properties, and designed reactions between these properties. Weapons and source devices on characters also provide abilities such as movement: players can climb to the top of a mountain and then glide towards the chief using a jetpack. Some weapon skills can even be used as tools for travel. For the designers, the new problem is determining which arrival methods should be recognized. [Two Q&A Sessions on Map Design, Source Tools, and Weapons](https://www.unrealengine.com/developer-interviews/tower-of-fantasy-leverages-unreal-engine-to-bring-open-world-action-to-mobile-pc-and-playstation?lang=zh-CN)

## Describe learning opportunities using outcomes and pathways

Assuming the task requires players to light up beacons on the other side, one path involves lowering a bridge, while the other involves gliding from a high vantage point. If the level aims to test observation of the terrain, both approaches are viable. However, if the objective is to teach new players how to operate winches, directly reaching the other side might mean that subsequent levels will default to skills that have not yet been mastered by the player. Although both tasks are labeled as "lighting beacons," the acceptance criteria differ significantly. This beacon is a fictional example used in reading exercises; the original discussion in the interview focused on various solutions allowed by open systems.

## Find the accidentally dead precondition using two copies of the save file

Provide a basic save file, and another with the displacement tool. Enter the endpoint from both sides, try to trigger the target, leave, and re-enter each other. Then check the rewards and proceed to the next dialogue. If the glider can only return to the bridge after landing to trigger the mechanism, record which trigger carries the implicit prerequisite. This way, players can enjoy discovering shortcuts, and it becomes clear which lessons must be placed at locations that all routes pass through.
