---
title: "Why Does Duskers Ask Players to Type Commands to Drones?"
subtitle: "Tim Keenan has incorporated a sense of loneliness into the input methods. The commands not only expand people's capabilities but also remind players to interact with machines through screens."
kind: "开发者访谈"
group: "Game Developer · Road to the IGF"
year: "2017"
categories: ["industry", "design"]
sourceAuthors: ["Joel Couture"]
interviewees: ["Tim Keenan"]
keywords: "Duskers Misfits Attic Unmanned Vehicle Command Line Interface Narrative Atmosphere Design Principles GDC"
status: "IGF 系列文字访谈专题研读 · 老旧设备与操作方式，附同题演讲"
sources: [{"label": "Tim Keenan · Old Devices and Command Line Q&A", "url": "https://www.gamedeveloper.com/design/road-to-the-igf-misfits-attic-s-i-duskers-i-", "interview": {"format": "Public Interview Text", "guest": "Tim Keenan"}}, {"label": "GDC Official Video · Finding Duskers: Innovation Through Better Design Pillars", "url": "https://www.youtube.com/watch?v=kzQDVtysXjA"}, {"label": "GDC Vault · Finding Duskers Event", "url": "https://www.gdcvault.com/play/1024176/Finding-Duskers-Innovation-Through-Better"}]
---

In *Duskers*, you sit at a console sending commands to drones inside abandoned space freighters to recover supplies. Every order you type corresponds directly to a specific hatch, corridor, or piece of machinery aboard the ship. When power and spare parts run low and something dangerous lurks inside the vessel, that physical distance between the control room and the hazardous site directly limits how much you can see and how directly you can help.

<span id="from-two-peoples-space-salvage-to-a-single-console" aria-hidden="true"></span>

## From Two-Person Salvage to a Single Console

The game was not originally conceived as a solo console experience. Developer Tim Keenan first imagined two people salvaging a derelict ship together: one person coordinating from the control room, and the other boarding the vessel. When sizing the scope of the project, Keenan kept the control-room operator role he most wanted to play and handed the boarding duties over to drones. As the derelict ships and aging equipment came into sharper focus, the tone shifted away from a buddy comedy toward deeper isolation and unease. [Keenan Discusses Concepts and Old Equipment](https://www.gamedeveloper.com/design/road-to-the-igf-misfits-attic-s-i-duskers-i-)

<span id="one-command-explains-both-what-i-can-do-and-where-i-am-located" aria-hidden="true"></span>

## Why Typed Orders Instead of Mouse Drag-and-Click

Functionally, standard drag boxes and right-clicks could have moved the units just fine. However, requiring you to type orders a machine can parse keeps you grounded at the console while a machine performs the risky work inside the ship.

Keenan also observed that players still readily projected personalities onto their drones. Learning to operate the equipment can feel alien at first, yet that initial unfamiliarity makes a drone genuinely worth caring for once it pulls you out of a bad situation. For a closer look at how the team prioritized its design pillars during development, Keenan discusses the project's design priorities in a separate GDC talk. [Official speech recording](https://www.youtube.com/watch?v=kzQDVtysXjA)

<span id="perform-two-small-trials-with-the-same-command" aria-hidden="true"></span>

## Suggested Prototype Comparison Test

If you want to test how interface distance shapes player immersion in your own prototype, we suggest keeping the exact same map and the same objective—retrieving a damaged drone—while testing two separate interfaces: click-to-move and typed commands:

* **Check first-try execution**: Observe whether new players can successfully issue the retrieval order on their very first attempt.
* **Ask about spatial presence**: After the salvage run, ask testers where they imagined themselves during the operation—on site or working remotely.
* **Fix syntax friction first**: If testers spend most of the session making syntax errors, improve the command list and error messages before judging what the interface distance actually contributes to the mood.
