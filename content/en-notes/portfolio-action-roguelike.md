---
title: "Action Roguelike｜Component-Based Actions and World Save State"
subtitle: "Organize attacks and movement in a C++ action component, and trace how save records find and restore world actors."
kind: "项目索引"
group: "作品集"
status: "仓库索引"
categories: ["portfolio","engine","source"]
sourceAuthors: ["Shuyang Xing","Tom Looman"]
keywords: ["Learning_ActionRoguelike","UE 4.27","C++","Actor Component","UObject","Gameplay Tags","RPC","SaveGame","serialization","object identity"]
sources: [{"label":"Learning_ActionRoguelike","url":"https://github.com/X-Believer/Learning_ActionRoguelike"},{"label":"Action lookup, local execution, and server RPC","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueActionComponent.cpp#L113-L138"},{"label":"World-object serialization and restoration","url":"https://github.com/X-Believer/Learning_ActionRoguelike/blob/be43c84a0f2d253e659b5b7850485fea19385e36/Source/ActionRoguelike/Private/RogueGameModeBase.cpp#L270-L338"}]
related: ["shuyang-projects","looman-savegame-identity","looman-framework-lifetime","looman-pso-first-draw"]
---

The moment a player hits the Dash key, the character hands an action name off to a component; when they trigger a save at a bonfire, the Game Mode has to scan the level and decide which world objects warrant a save record. Built around Tom Looman's course, this UE 4.27 learning project separates local ability dispatch from global world persistence through two distinct entry points.



## Where Actions and World State Live

When tracing ability activation or network responsiveness, the primary entry point is `URogueActionComponent`. Given an action name, the component looks up the matching action, evaluates `CanStart`, and executes the logic if the check passes, while a client also dispatches a server request on start. Following this path makes it clear where responsive local feedback ends and authoritative server decisions begin, as well as what happens when client and server states diverge at the moment of activation.

World persistence sits on the Game Mode side. During a save, the routine filters level actors through an interface, captures each actor's name and transform, and serializes any fields marked `SaveGame` into the record. On load, the Game Mode matches scene objects by actor name, writes back the saved properties, and triggers an interface callback so each actor can rebuild its visual state. Renaming a single chest in the map provides a concrete test case: once renamed, the loader can no longer match it against its prior record, illustrating why a save format built for an evolving map eventually needs stable object IDs.

<span id="résumé-highlights" aria-hidden="true"></span>

## Engineering Takeaways and Résumé Highlights

When summarizing this UE 4.27 codebase on a résumé or in a technical interview, the work breaks down cleanly into decoupled ability flow and reflection-backed serialization:

- Implemented component-based action dispatch and server RPCs in UE 4.27 C++ to structure start conditions and execution paths for abilities such as attacks and dashes.
- Leveraged UE reflection serialization and `SaveGame` to capture and restore world actors, with concrete discussion points around actor identity matching, save-version changes, and post-load visual restoration.
