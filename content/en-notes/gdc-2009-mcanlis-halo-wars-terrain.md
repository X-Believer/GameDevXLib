---
title: "Why Halo Wars Split Terrain Into Multiple Representations"
subtitle: "Colt McAnlis explains how Ensemble sculpted overhangs on Xbox 360, baked walkable ground for units, and kept up with RTS camera jumps."
year: "2009"
kind: "GDC 精读"
group: "GDC 2009"
categories: ["gdc","design"]
speakers: ["Colt McAnlis"]
keywords: ["Halo Wars","terrain rendering","vector displacement","SimRep","VisRep","terrain editor","texture cache","erosion"]
status: "全场转录精读"
sources: [{"label":"GDC Vault · 2009 conference listings","url":"https://gdcvault.com/browse/gdc-09/"},{"label":"Official GDC recording","url":"https://www.youtube.com/watch?v=In1wzUDopLM"},{"label":"Public English machine transcript","url":"https://dklassic.github.io/GDC-transcript/?v=In1wzUDopLM"}]
related: ["gdc-2009","gdc-2021-alpha-point","game-algorithm-navmesh-build"]
---

One tap on an RTS minimap can move the camera to the other end of a battlefield. A cinematic can bring the same camera down inside a canyon, where overhangs and the map's horizon are suddenly visible. Meanwhile, scores of units need to find their way around. At GDC 2009, Ensemble graphics programmer Colt McAnlis explained how Halo Wars built different representations for those jobs and derived them from shared level content where it could. This archive follows the English machine transcript of the official recording from the introduction at 00:03 through the recorded Q&A at 1:02:10. [Official GDC recording](https://www.youtube.com/watch?v=In1wzUDopLM) · [English transcript](https://dklassic.github.io/GDC-transcript/?v=In1wzUDopLM)

<span id="sculpt-a-cliff-as-part-of-the-surface" aria-hidden="true"></span>
## Sculpting Cliffs In-Grid While Measuring Budgets Separately

In Age of Empires III, separate, denser cliff meshes added horizontal displacement to a regular heightfield. The seams and the mismatch in textures took handwork because the two shapes came from different authoring workflows. [04:52, the older cliff workflow](https://www.youtube.com/watch?v=In1wzUDopLM&t=292s) Halo Wars stored three axes of displacement per vertex on the regular grid, so artists could sculpt an outcrop directly. Stretching the surface still spread the same texels across more rock. Artists sometimes moved vertices from nearby flatter ground into the cliff to distribute samples more evenly, and the exporter eventually automated some of that work in low-density areas. The talk also shows a hydraulic erosion tool that can output a mask of erosion intensity, allowing artists to paint exposed soil into the channels using the same operation that shaped them. [10:46, vector displacement and texel density](https://www.youtube.com/watch?v=In1wzUDopLM&t=646s) · [55:45, erosion masks](https://www.youtube.com/watch?v=In1wzUDopLM&t=3345s)

<span id="measure-memory-decoding-and-authoring-time-separately" aria-hidden="true"></span>

## Measure Storage, Decoding, and Authoring Separately

Choosing a grid resolution takes separate checks on memory footprint, vertex decoding work, and authoring time. McAnlis describes a first grid at 4,096 by 4,096 vertices, with about 400 MB of uncompressed positions and normals; one compression scheme brought it down to about 32 MB and required seven texture samples in the vertex shader to reconstruct the surface. [14:46, memory and decoding](https://www.youtube.com/watch?v=In1wzUDopLM&t=886s) When the team cut the grid's side length in half while preserving its world coverage, the artists did not initially notice the missing density, yet even 2,048 by 2,048 vertices took too much time to sculpt and lay out. The shipped cap was 1,280 by 1,280, and McAnlis reports a footprint of roughly 14 MB for the displacement and associated vertex data he describes, while the terrain texture cache is a separate budget. To evaluate that trade-off in another project, try a low camera angle for visual quality, measure the vertex cost, and have an artist finish a representative area—those three tests may favor different resolutions. [16:49, reducing the authoring load](https://www.youtube.com/watch?v=In1wzUDopLM&t=1009s)

<span id="units-walk-on-the-simrep-while-the-visrep-shows-the-overhang" aria-hidden="true"></span>
## Hardware-Tessellated Visuals Over a Single-Layer Heightfield

 The visible surface later used hardware tessellation, where the CPU estimates a patch's projected area and adjacent edges must agree on their density to stay closed. [23:49, tessellating patches](https://www.youtube.com/watch?v=In1wzUDopLM&t=1429s) Units took their raycasts and pathfinding from separate data: at export, an orthographic view from above wrote world heights into a lower-resolution target, which the CPU reads back as a heightfield, and level makers can flag a bridge or a ship's deck for inclusion in that bake so units can walk on the structure without a second hand-authored height map. [28:07, the separate simulation surface](https://www.youtube.com/watch?v=In1wzUDopLM&t=1687s) · [31:12, adding meshes to the bake](https://www.youtube.com/watch?v=In1wzUDopLM&t=1872s) McAnlis explains the limit in the Q&A: one horizontal location has one simulated ground height, so the pathfinder cannot offer both a route across a bridge and a route beneath it at the same location. [59:22, the single-layer limit](https://www.youtube.com/watch?v=In1wzUDopLM&t=3562s) Decals had a separate top-and-bottom representation built with depth peeling so a marker could appear below an overhang, leaving a visually correct marker over single-layer pathfinding.

<span id="put-the-cache-through-repeated-minimap-jumps" aria-hidden="true"></span>
## Texture Caching Under Minimap Jumps and How to Test It

 A jump can replace every visible terrain chunk while new unit meshes compete for the same texture decompression budget. [36:42, minimap jumps and texture load](https://www.youtube.com/watch?v=In1wzUDopLM&t=2202s) Ensemble moved terrain blending into texture space, then compressed and cached the composited channels on the GPU while reserving the cache up front and pointing texture headers at the appropriate ranges to avoid repeated resource creation; McAnlis also found that recency alone was a weak way to choose pages for eviction under that camera pattern. [38:18, texture-space blending and caching](https://www.youtube.com/watch?v=In1wzUDopLM&t=2298s) · [40:19, cache eviction](https://www.youtube.com/watch?v=In1wzUDopLM&t=2419s) To borrow the lesson today, record two equally long camera traces—one panning across the map and one jumping between distant battles—logging texture readiness and the slowest frames, and check which floor units actually follow around a bridge with two plausible routes so one test checks whether rendering keeps pace with the camera while the other checks whether the cheaper simulation data preserves the routes players expect.
