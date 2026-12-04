---
title: "A model failed to load. Should you check the path or the asset structure first?"
subtitle: "Follow Piccolo from an asset address to a file, JSON and a runtime type. Each transition has a different failure condition."
kind: "课程对读"
group: "GAMES104 · Piccolo 学习仓库"
categories: ["courses", "engine", "source"]
sourceAuthors: ["GAMES104 课程组", "BoomingTech"]
keywords: "GAMES104 Piccolo AssetManager Resource Loading Serialized JSON Resource Address"
status: "公开讲义选页与源码对读"
related: []
sources: [{"label": "GAMES104 Lecture 2 · PDF Pages 12–13", "url": "https://slides.games-cn.org/course/GAMES104_Lecture02.pdf#page=12"}, {"label": "Learning Repository · Paths, Files, Parsing, and Deserialization", "url": "https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/resource/asset_manager/asset_manager.h#L19-L46"}, {"label": "Learning Repository · Actual Callers of Object Resources", "url": "https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/framework/object/object.cpp#L81-L98"}, {"label": "Formal Course Catalog and Video Access", "url": "https://games-cn.org/games104-slides/"}]
---

The file can be seen in the resource browser, but it cannot be loaded during runtime. There are still a few steps between "file exists" and "the engine has obtained the available objects". In the second lecture, we will discuss offline import, runtime reference, and lifecycle separately at the resource level. When reading the examples, you can proceed along a specific address first. [GAMES104 Lecture 2 · PDF Pages 12–13](https://slides.games-cn.org/course/GAMES104_Lecture02.pdf#page=12)

The example uses Piccolo, the C++ teaching engine from GAMES104. Suppose we want a crate to appear in a test scene. At runtime the engine loads its object definition by asset URL and uses it to assemble the mesh component required to draw it. Check two observations separately. Did the crate object get created, and did it receive a mesh component? Start with definition loading if the object is missing. If the object exists without its mesh, follow the component list in the definition. Those observations give you distinct starting points for the same blank screen.

## One read involves crossing three boundaries

AssetManager's loadAsset accepts an asset address and a destination type. It resolves the path with getFullPath, opens the file and passes the text to the JSON parser. A file-open failure and a parse error log different messages, but both return false. Only then does Serializer::read fill the destination. Success from the outer call tells you that this read path completed. To verify that all fields required by a type are correct, inspect its constraints and the data its caller actually uses. [Path resolution, file access, parsing and deserialization](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/resource/asset_manager/asset_manager.h#L19-L46)

## How to make the results of troubleshooting distinguishable?

Three types of practice inputs can be prepared for the same object: paths that do not exist, JSONs lacking closing parentheses, and syntax that is valid but lacks the definitions of expected components. The first two target file and syntax errors; the third should continue to check the target object and subsequent assemblies. If the GObject definition fails to load, an immediate return is expected; if it succeeds, the component processing will proceed. Therefore, situations such as "no character generation" and "character generation occurred but no grid" should be recorded separately. [Learning Repository · Actual Callers of Object Resources](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/framework/object/object.cpp#L81-L98)

The course notes also describe reference schemes such as GUIDs. The entry point traced here uses string addresses. To support asset renames, decide whether the importer, a redirect table or a persistent identifier is responsible for repairing old references. Then test loading a save from before the rename and another from afterward.
