---
title: "The coach keeps moving forward. How does Darkest Dungeon II make the scenery change?"
subtitle: "Marielle Fox and Colin Towle trace the road geometry, environment tiles, and balancing tool that gave artists control over generated landscapes."
year: "2025"
kind: "GDC 精读"
group: "GDC 2025"
categories: ["gdc","design"]
speakers: ["Marielle Fox","Colin Towle"]
keywords: ["Darkest Dungeon II","Red Hook Studios","procedural generation","tiles","map generation","artist tools","random seed"]
status: "全场转录精读"
sources: [{"label":"GDC Vault · Session and speakers","url":"https://gdcvault.com/play/1035493/Evolving-Worlds-from-the-Crumbling"},{"label":"Official GDC video · YouTube transcript panel","url":"https://www.youtube.com/watch?v=9j3I3owY8a8"}]
related: ["gdc-2025","gdc-2016-eiserloh-camera-math"]
---

At a fork in *Darkest Dungeon II*, a stagecoach can turn toward supplies, while the other road still trails away into the distance. The player can see the route they gave up. Both roads need to be traversable, and the same generator has to carry that coach through open farmland and city streets that crowd the roadside. Red Hook lead environment artist Marielle Fox and co-technical director Colin Towle explain how those requirements reshaped their generator. This article follows the official video's complete English transcript from 0:00 to 1:00:26, including the audience questions from 46:09. The original YouTube page has the transcript panel. [GDC Vault session](https://gdcvault.com/play/1035493/Evolving-Worlds-from-the-Crumbling) · [06:17, requirements for roads and intersections](https://www.youtube.com/watch?v=9j3I3owY8a8&t=377s)

## A road can connect and still be miserable to drive

The first prototype joined large, handmade scenes. Each carried roads, interaction nodes, and scenery. Standard entrances and exits made the programming straightforward, while one artist had to lay out and dress a large piece of the region at a time. Returning players could recognize landmarks and infer the choices that lay ahead. Smaller tiles made more combinations feasible. Hexagons split roads easily, but rotating a tile in 60-degree steps made some city buildings sit at the wrong angle. Repeated gaps at tile edges also loosened streets that needed to feel crowded. [08:49, the large-scene prototype](https://www.youtube.com/watch?v=9j3I3owY8a8&t=529s) · [16:45, what hexes did to city streets](https://www.youtube.com/watch?v=9j3I3owY8a8&t=1005s)

Squares let the buildings line up. The coach camera, however, swung across every right-angle turn and rushed to recenter, often just before another bend. Spreading the turns over larger tiles left the same problem in the sequence of corners. Capping turns at 45 degrees meant solving diagonal connections on a square grid, and it kept attention farther down the road. The team also made routine internal tests generate new regions and fail when a tile was missing, leaving enough information to reproduce the case. They arrived at ten base road shapes that, with rotation and mirroring, covered the connections they needed. [19:10, driving the square-grid prototype](https://www.youtube.com/watch?v=9j3I3owY8a8&t=1150s) · [21:15, capping the turn angle](https://www.youtube.com/watch?v=9j3I3owY8a8&t=1275s) · [24:39, catching missing tiles](https://www.youtube.com/watch?v=9j3I3owY8a8&t=1479s) · [25:49, the ten base shapes](https://www.youtube.com/watch?v=9j3I3owY8a8&t=1549s)

## Lay the route first, then decide what the player can see

The generator places interaction nodes and connects them with road tiles carrying bounds and connection data. High-resolution decor fills the roadside. Lower-detail background fills the remaining gaps, sometimes with a simple plane and an alpha texture. In the Valley, decor pieces of different sizes, up to six by six grid cells, can overlap in the camera's view and conceal the footprint of the underlying grid. The same traversability rules can support a layered valley or a farm where much of the view has to stay open. The difference lies in how the landscape around the road is composed. [28:14, road, decor, and background tiles](https://www.youtube.com/watch?v=9j3I3owY8a8&t=1694s) · [30:23, the Valley demonstration](https://www.youtube.com/watch?v=9j3I3owY8a8&t=1823s)

## Replace an opaque weight with a visible result

Fox understood that a placement weight of nine raised a tile's priority, but found it hard to predict whether it would show up every few seconds or once in a full run. The balancing tool put a region's tiles and weights side by side, generated a test map, and reported how often each tile appeared. She could then change a value and compare the output immediately. The Q&A adds two constraints that matter in practice. Per-chunk limits can keep identical trees from appearing side by side, and farm sections can be reserved for crop tiles through subtypes while the weights stay fixed. A weight adjusts frequency. A subtype specifies where something belongs. [32:39, why the weight was hard to use](https://www.youtube.com/watch?v=9j3I3owY8a8&t=1959s) · [36:21, the balancing tool](https://www.youtube.com/watch?v=9j3I3owY8a8&t=2181s) · [47:42, chunk-level repetition](https://www.youtube.com/watch?v=9j3I3owY8a8&t=2862s) · [53:11, subtypes and fixed weights](https://www.youtube.com/watch?v=9j3I3owY8a8&t=3191s)

For a prototype, generate the same farm twice from a fixed set of seeds. Record connectivity and the sharpest turn on the first pass. After changing a few decor weights, record landmark counts and spacing by segment and take screenshots from behind the coach. If every route works but the farm feels as cramped as the city, space out the focal pieces and adjust the density of adjoining stretches together. Replaying the same road makes it possible to identify what closed up the view and check whether the change opened it again.
