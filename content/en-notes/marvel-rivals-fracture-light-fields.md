---
title: "The Wall Shattered in Marvel Rivals—Why Does the Light Still Act Like It's Blocked?"
subtitle: "The NetEase team aligned the distance fields required by Chaos's fragments with those of Lumen, thereby establishing a dependency between the two engine systems."
kind: "开发者访谈"
group: "Unreal Engine · 网易互娱"
year: "2025"
categories: ["industry", "engine"]
sourceAuthors: ["Epic Games"]
interviewees: ["阮伟康"]
keywords: "Marvel Rivals Chaos Geometry Collection Lumen software rendering, distance field, dynamic lighting, environmental destruction"
status: "文字访谈专题研读 · 场景破坏与软件光追"
sources: [{"label": "NetEase Chief Technical Planner Ruan Weikang Discusses Scenario Destruction and Distance Field", "url": "https://www.unrealengine.com/developer-interviews/unreal-engine-powers-marvel-rivals-to-create-a-new-multiverse-of-marvel-heroes?lang=zh-CN", "interview": {"format": "Public Interview Text", "guest": "阮伟康"}}]
---

<span id="the-player-opened-a-gap-how-does-the-renderer-know-the-new-shape" aria-hidden="true"></span>

## How the Renderer Perceives New Spatial Contours After a Wall Collapses

In Marvel Rivals, players team up and deploy hero abilities to contest strategic space; once a wall blocking a lane collapses, opponents behind it become visible and teammates gain a fresh avenue of approach. For technical artists, making that opening read consistently across movement routes, sightlines, and room brightness requires writing the destruction into both the collision geometry and the representation used for lighting calculations.

The outline of the newly formed breach governs how much sky enters the space and where the interior should brighten. According to Weikang Ruan, the team's software ray tracing path relied on distance fields when upgrading to UE5, yet the Chaos Geometry Collections used at the time could not supply the required fields. [Questions and answers about Lumen and Chaos in the original interview](https://www.unrealengine.com/developer-interviews/unreal-engine-powers-marvel-rivals-to-create-a-new-multiverse-of-marvel-heroes?lang=zh-CN) Within that specific asset setup and rendering pipeline, a wall could fracture convincingly for gameplay while the lighting still behaved as if the barrier remained intact, or leaked light through unintended gaps.

<span id="let-the-shapes-of-computational-lighting-follow-the-fragments-involved-in-destruction" aria-hidden="true"></span>

## Keeping Computational Lighting Shapes Aligned with Fractured Pieces

To bridge this data gap during the fracturing stage, the team converted each building's simplified collision into static meshes, sliced them along the exact same fragment boundaries as the main structure, and assigned them similar surface colors. Every static mesh capable of generating a distance field was paired with its corresponding Geometry Collection fragment and hidden from standard visual rendering, allowing the visible wall, the collidable wall, and the wall referenced by Lumen for lighting to maintain distinct representations synchronized by production tools. [Ruan Weikang describes the steps of asset processing](https://www.unrealengine.com/developer-interviews/unreal-engine-powers-marvel-rivals-to-create-a-new-multiverse-of-marvel-heroes?lang=zh-CN)

<span id="leave-two-diagnostic-diagrams-in-your-own-level" aria-hidden="true"></span>

## Using Same-Camera Diagnostic Captures to Isolate Lighting Anomalies

During level debugging, developers can capture both the standard rendered view and the distance field visualization from a locked camera angle before and after destruction, placing a light-colored floor behind the wall to make brightness shifts easy to compare. If a hole appears in the standard render while the distance field visualization still displays an unbroken wall, troubleshooting should begin by tracing asset generation, fragment transforms, and component updates; if the breach matches across both views, the investigation should shift to the lighting configuration. This diagnostic exercise uses a single visual comparison to determine which underlying system requires attention next.
