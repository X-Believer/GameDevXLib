---
title: "Why Do 100 Identical Trees in a Scene Still Produce Multiple Draw Calls?"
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

When building a forest, level designers routinely duplicate the exact same tree asset a hundred times across a hillside. On disk, the project may store just a single mesh file, avoiding duplicate geometry uploads. Yet when you open a graphics profiler, the number of draw calls submitted to the GPU is rarely 1. This happens because resource sharing and render batching target two fundamentally different costs in the pipeline. As structured in Lecture 4, an engine first introduces resource sharing across multiple objects to save memory and loading overhead, and then groups instances that share both the same material and the same submesh into batches to reduce CPU submission overhead. Sharing geometry alone does not guarantee that everything collapses into a single draw. [GAMES104 Lecture 4, PDF pp. 39–43](https://slides.games-cn.org/course/GAMES104_Lecture04.pdf#page=39)



## Let's first ask whether they can be placed in the same group.

Looking inside Piccolo's G-buffer rendering path reveals the exact sorting rules that govern this behavior. Once visible mesh nodes are collected for the frame, the renderer groups them first by material, and then within each material bucket, groups them again by mesh. Batching does accommodate plenty of per-object variation: instances in the same group can hold different model matrices for distinct positions, rotations, and scales, and skinned instances can even carry their own joint transformations. The hard boundary lies in resource pointers. Even if two trees look virtually identical on screen, they will not land in the same group if they actually reference different material resources. A shared mesh remains valuable for memory efficiency, but it does not automatically eliminate material switching. [Learning Repository · Bucket by Material and Mesh](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/render/passes/main_camera_pass.cpp#L2112-L2129)



## Why do we still need to submit the code in multiple batches within the same group?

Even when trees share both mesh and material, a single group can still split during the rendering phase due to buffer capacity limits. As the renderer prepares to draw, it divides each group according to the maximum number of instances that can be processed in one submission, populates each batch with the corresponding per-instance matrices, and passes the actual instance count for that specific batch into the draw call. Consider a concrete teaching model example where the maximum capacity per batch is 4 instances. If 7 trees use material A and 3 trees use material B while all sharing the same mesh, this single pass requires 2 plus 1 batches: material A splits into two batches of 4 and 3 instances, while material B takes one batch of 3. Here, 4 is strictly an illustrative parameter; in production code, the exact per-batch ceiling depends on the target implementation and underlying buffer layout. [Learning Repository · Batch Writing of Instance Data](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/render/passes/main_camera_pass.cpp#L2201-L2248) · [Learning Repository · Instance Drawing Generation](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/render/passes/main_camera_pass.cpp#L2318-L2325)

When you capture a frame to investigate unexpected draw call counts, logging four metrics in sequence keeps diagnostics clear: the number of visible entities entering the pass, the count of distinct material and mesh combinations, the number of nonempty batches, and the total instances drawn. Comparing visible entities against unique material-mesh pairs immediately exposes unnecessary material variants that silently fracture batches. At the same time, isolating these counts to a single pass prevents a separate draw of the exact same tree in a shadow pass from being mistaken for a batch split in your main geometry pass.
