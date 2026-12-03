---
title: "Why do a hundred identical trees still need several draw calls?"
subtitle: "Follow material groups, meshes and instance batches to see which work resource sharing actually removes."
kind: "课程对读"
group: "GAMES104 · Piccolo 学习仓库"
categories: ["courses", "engine", "source"]
sourceAuthors: ["GAMES104 课程组", "BoomingTech"]
keywords: "GAMES104 Piccolo Instantiation Batch Materials Draw Calls Resource Reuse GPU"
status: "公开讲义选页与源码对读"
related: []
sources: [{"label": "GAMES104 Lecture 4 · Pages 39–43 of PDF", "url": "https://slides.games-cn.org/course/GAMES104_Lecture04.pdf#page=39"}, {"label": "Learning Repository · Bucket by Material and Mesh", "url": "https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/render/passes/main_camera_pass.cpp#L2112-L2129"}, {"label": "Learning Repository · Batch Writing of Instance Data", "url": "https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/render/passes/main_camera_pass.cpp#L2201-L2248"}, {"label": "Learning Repository · Instance Drawing Generation", "url": "https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/render/passes/main_camera_pass.cpp#L2318-L2325"}, {"label": "Formal Course Catalog and Video Access", "url": "https://games-cn.org/games104-slides/"}]
---

A scene with a hundred copies of a tree may still store just one mesh on disk, yet it need not submit just 1 draw. Lecture 4 first introduces resource sharing, then groups instances with the same material and submesh into batches. The two steps reduce different costs. [GAMES104 Lecture 4, PDF pp. 39–43](https://slides.games-cn.org/course/GAMES104_Lecture04.pdf#page=39)

## Let's first ask whether they can be placed in the same group.

In Piccolo's G-buffer path, the grid nodes are first grouped by material, and then within each group, they are grouped by mesh. Instances can have different model matrices; instances that require skinning also carry their respective joint information. The two trees look similar, but if they actually point to different material resources, they are not in the same group. Shared meshes still have value, but material switching is not automatically eliminated. [Learning Repository · Bucket by Material and Mesh](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/render/passes/main_camera_pass.cpp#L2112-L2129)

## Why do we still need to submit the code in multiple batches within the same group?

During the rendering phase, the instances will be divided into groups based on the number of instances that can be processed at one time. Each group will then be populated into a corresponding matrix, which will be passed in along with the actual number of instances. Assuming that the maximum number of instances per batch for the teaching model is 4, with 7 instances using material A and 3 using material B, both sharing the same grid, this pass requires 2 plus 1 batches. 4 is an example parameter; the specific maximum number should be determined based on the target implementation and buffer layout. [Learning Repository · Batch Writing of Instance Data](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/render/passes/main_camera_pass.cpp#L2201-L2248) · [Learning Repository · Instance Drawing Generation](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/render/passes/main_camera_pass.cpp#L2318-L2325)

In a frame capture, record the number of visible entities entering the pass, distinct material/mesh combinations, nonempty batches and total instances. Those counts reveal unnecessary material variants and keep a separate draw of the same object in a shadow pass from being mistaken for a split in the current batch.
