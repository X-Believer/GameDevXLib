---
title: "Action Roguelike | Action components and world saves"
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

When the player presses Dash, the character passes an action name to a component. At a bonfire, the Game Mode has to decide which world objects deserve a save record. This UE 4.27 project follows Tom Looman’s course and provides separate entry points for both concerns.

## Where actions and world state live

`URogueActionComponent` looks up an action by name and calls `CanStart`. A client also sends a server request when starting the action. This is a useful path for explaining responsive local feedback and what happens when the server has different state. The save path filters actors through an interface, records their names and transforms, and serializes SaveGame fields. On load, it matches actors by name, restores their data, and invokes an interface callback. Renaming a chest in the map gives a concrete way to discuss why a longer-lived save format may need stable object IDs.

## Résumé highlights

- Implemented component-based action dispatch and server RPCs in UE 4.27 C++ for abilities such as attacks and dashes.
- Used UE serialization and SaveGame to restore world actors, with clear discussion points around actor identity, save-version changes, and visual restoration.
