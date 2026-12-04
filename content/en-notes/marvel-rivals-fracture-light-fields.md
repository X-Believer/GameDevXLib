---
title: "A wall shatters in Marvel Rivals. Why does the lighting still look as though it's there?"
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

## The player opened a gap, how does the renderer know the new shape?

Players in Marvel Rivals use hero abilities to contest space as a team. Breaking a wall that covered a lane can let a player see an opponent and give a teammate a new approach. The destruction also has to reach both collision and the geometry used for lighting. Only then does the opening agree with the routes and the room the players can see.

After the wall collapses, the areas of the sky and interior that should light up depend on the new shape of the building. Ruan Weikang recalled that when the team upgraded to UE5, they used software ray tracing with path-dependent distance fields. However, the Geometry Collection assets used by Chaos were unable to generate the required distance fields. The assets could be broken down beautifully, but this resulted in light leakage or incorrect lighting updates after the breakage. This experience has a clear context related to specific engine versions and rendering paths. [Questions and answers about Lumen and Chaos in the original interview](https://www.unrealengine.com/developer-interviews/unreal-engine-powers-marvel-rivals-to-create-a-new-multiverse-of-marvel-heroes?lang=zh-CN)

## Let the shapes of computational lighting follow the fragments involved in destruction

During the cutting phase, the team converts the simplified collision bodies of the building into static mesh objects. These objects are cut along with the building, and each fragment is assigned a similar material color. Each static mesh object that generates a distance field is combined with the corresponding GC fragment. The visible rendering of the static mesh objects themselves is hidden. The walls that are visible, those that can be collided with, and the walls used for lighting calculations each have their own representation. The production tools are responsible for maintaining their corresponding relationships. [Ruan Weikang describes the steps of asset processing](https://www.unrealengine.com/developer-interviews/unreal-engine-powers-marvel-rivals-to-create-a-new-multiverse-of-marvel-heroes?lang=zh-CN)

## Leave two diagnostic diagrams in your own level.

It is possible to record the normal images and distance field visualizations before and after destruction from the same camera position. A light-colored ground that is easy to compare in terms of brightness should be placed behind the wall. If there is already a hole in the image, but the distance field still shows a complete wall, then the investigation should start by tracking the resource generation, fragment transformation, and component updates. If the holes in the two images are consistent, then the lighting settings should be checked. The value of this exercise lies in using one observation to determine which system to investigate next.
