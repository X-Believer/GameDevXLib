---
title: How can an animator reproduce a fighting-game bug that is one frame off?
subtitle: Follow a Mortal Kombat 1 test request from a live move list to a reproducible UE script that can travel with a bug report.
kind: GDC 精读
group: GDC 2025
year: '2025'
categories:
- gdc
- engine
keywords:
- Mission Kontrol
- Mortal Kombat 1
- NetherRealm
- Slate
- Messaging
- Unreal Frontend
- combat debugging
- automation
- reproduction
- Etienne Palmer-Campbell
speakers:
- Etienne Palmer-Campbell
status: 作者讲稿精读
sources:
- label: GDC · speaker notes and slides
  url: https://media.gdcvault.com/gdc2025/Slides/Palmer-Campbell_Etienne_MissionKontrolRevolutionizing.pdf
- label: GDC Vault · recording
  url: https://gdcvault.com/play/1035569/Tools-Summit-Mission-Kontrol-Revolutionizing
related:
- gdc-2025
- gdc-2018-rollback
---

**Reading material.** This study covers Etienne Palmer-Campbell’s 59-page conference PDF, including per-slide notes, cues for the demos, and the transition to questions. Page numbers refer to the PDF sequence. The demo actions below follow the speaker’s written descriptions. The recording is the source for live remarks and audience questions. The example project used UE4. [Conference PDF](https://media.gdcvault.com/gdc2025/Slides/Palmer-Campbell_Etienne_MissionKontrolRevolutionizing.pdf) · [Conference recording](https://gdcvault.com/play/1035569/Tools-Summit-Mission-Kontrol-Revolutionizing)

## Why was training-mode input replay insufficient?

A single character interaction in *Mortal Kombat 1* can involve animation, cloth, VFX, sound, and a cinematic. Some characters have more than a hundred moves. A move list can lag behind a development build. Before an artist can fix a cloth problem, someone must choose the characters, set their distance, and enter the move at the correct instant. Training mode replays inputs, but somebody skilled still has to record the first success. Conan’s resurrection adds another requirement: prepare the state in which the move can actually trigger. Give the artist that ability and a job that once needed two people can be reproduced by the person revising the asset. [Pages 10–19 · Reproduction requests](https://media.gdcvault.com/gdc2025/Slides/Palmer-Campbell_Etienne_MissionKontrolRevolutionizing.pdf#page=10)

## Which machine knows the move list?

The first version performed one modest task. Connect to a running game, ask for the current character’s moves, show them in a Slate window, and request the selected move. The game-side debug adapter can reach gameplay APIs and is excluded from retail builds. The tool-side adapter manages connections and messages. After a branch, character, or platform change, the list still describes what this instance reports now. Later in the talk Palmer-Campbell stresses that the tool asks the game for the list instead of inferring it from files on disk. [Pages 24–28 · Architecture and notes](https://media.gdcvault.com/gdc2025/Slides/Palmer-Campbell_Etienne_MissionKontrolRevolutionizing.pdf#page=24) · [Pages 45–46 · First demo](https://media.gdcvault.com/gdc2025/Slides/Palmer-Campbell_Etienne_MissionKontrolRevolutionizing.pdf#page=45)

The team traced Session Frontend downward. Widget Reflector located its Slate implementation, Messaging supplied endpoints, and Session Services already supported discovery and active sessions. The team built a Fight Browser for control over connection interactions. When more tools needed the connection, they had to depend on the fight tool or move into its plugin. In hindsight, Palmer-Campbell recommends trying the existing Session Browser first. The standalone host involved a separate choice. They avoided rewriting Session Browser but changed the UnrealFrontend build target so it could load the plugin, isolating dependencies on Editor modules. [Pages 29–43 · Finding the existing pieces](https://media.gdcvault.com/gdc2025/Slides/Palmer-Campbell_Etienne_MissionKontrolRevolutionizing.pdf#page=29)

## What should travel with the bug report?

QA first asked for simultaneous actions by both players and frame-by-frame advancement. As adoption grew, the tool could assemble actions, waits, and state resets into scripts. Getting two fighters to jump and kick each other in the air is hard to repeat by hand. A script exports to JSON and can accompany the ticket. On import, verify characters and settings. The game can answer character-specific queries only after the relevant character is loaded. In another demo, a small change in initial distance alters Ghostface’s reaction to hitting an ice clone. A list of buttons alone omits the spatial condition an artist needs to reproduce a cloth or effects problem. [Pages 45–53 · Scripting test cases](https://media.gdcvault.com/gdc2025/Slides/Palmer-Campbell_Etienne_MissionKontrolRevolutionizing.pdf#page=45)

## An acceptance test for your own UE project

**Archive exercise.** In a development build, describe one two-character attack with positions, facing directions, abilities, and the offset in simulation frames between inputs. Ask someone outside the combat team to import it from an empty scene and reproduce the same hit. Next substitute a different character. Can the tool explain which precondition changed? Measure time from issue receipt to first successful reproduction and count identical results across ten replays. The first measures the workflow. The second tests how completely actions and initial state are described. The speaker’s eventual batch smoke tests likewise build on reusable individual scripts. [Pages 54–58 · Reusing scripts](https://media.gdcvault.com/gdc2025/Slides/Palmer-Campbell_Etienne_MissionKontrolRevolutionizing.pdf#page=54)
