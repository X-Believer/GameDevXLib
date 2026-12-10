---
title: "How Can Animators Independently Reproduce Frame-Sensitive Fighting Game Bugs?"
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

## Why was training-mode input replay insufficient?

When an artist needs to fix a cloth clipping issue in Mortal Kombat 1, the hardest part is rarely adjusting the asset itself—it is getting that exact broken frame to appear reliably on their local machine. In a fighting game of this scale, a single character interaction can simultaneously trigger animation, cloth simulation, VFX, sound effects, and camera cinematics. With some characters boasting over a hundred moves and move lists often lagging behind active development builds, reproducing a specific cloth anomaly requires selecting the right fighters, standing at an exact distance, and inputting commands at the precise instant. While Training Mode can replay recorded inputs, capturing that first successful execution still demands a skilled player. Complex mechanics like Conan’s resurrection raise the bar even further: merely triggering the move is not enough, as the game state itself must first be set up to allow the resurrection to occur. Without dedicated tooling, an artist simply trying to tweak an asset has to pull in a second teammate to operate the controls, turning a solo fix into a two-person bottleneck. [Pages 10–19 · Reproduction requests](https://media.gdcvault.com/gdc2025/Slides/Palmer-Campbell_Etienne_MissionKontrolRevolutionizing.pdf#page=10)



## Which machine knows the move list?

In the UE4 example demonstrated by the speaker, the initial version of Mission Kontrol relies on an on-demand request-response workflow: once connected to a running game instance, the tool actively queries the active character's move list, displays it within a Slate UI, and dispatches execution requests back to the game upon user selection. Architecturally, an in-game debug adapter interfaces with gameplay APIs—a component stripped from retail builds—while the external tool handles network messaging and UI presentation. Because the displayed move data reflects what the connected instance returns at the moment of the query rather than static guesses scanned from disk, switching branches, characters, or target platforms requires querying the corresponding new instance to retrieve accurate data. [Pages 24–28 · Architecture and notes](https://media.gdcvault.com/gdc2025/Slides/Palmer-Campbell_Etienne_MissionKontrolRevolutionizing.pdf#page=24) · [Pages 45–46 · First demo](https://media.gdcvault.com/gdc2025/Slides/Palmer-Campbell_Etienne_MissionKontrolRevolutionizing.pdf#page=45)

Tracing UE4’s existing infrastructure downward, the team started at Session Frontend, using Widget Reflector to locate its Slate implementation, Messaging to establish communication endpoints, and Session Services to handle instance discovery and active session management. However, to maintain tight control over connection interactions, they built a custom Fight Browser instead of reusing existing components. That choice created architectural friction down the road—whenever other debugging tools needed to share the same connection, they either had to take a dependency on the combat tool or squeeze their features into its plugin. Looking back, speaker Etienne Palmer-Campbell recommends trying the built-in Session Browser first. Setting up a standalone host involved a separate trade-off: although the team avoided rewriting Session Browser, they modified the UnrealFrontend build target so it could load their plugin while carefully isolating dependencies on Editor modules—two distinct decisions with very different scopes of impact. [Pages 29–43 · Finding the existing pieces](https://media.gdcvault.com/gdc2025/Slides/Palmer-Campbell_Etienne_MissionKontrolRevolutionizing.pdf#page=29)



## What should travel with the bug report?

In subsequent iterations driven by QA requests for simultaneous two-player actions and frame-by-frame stepping, the tool expanded to support action sequencing, wait states, and state resets—enabling scenarios like two characters jumping and kicking simultaneously, with scripts exported as JSON files for bug reports. When importing a script to reproduce an issue, developers must verify that the active character and environment match the test conditions; as noted on slide 51 of the speaker's 59-page presentation, embedded script metadata helps confirm the proper character and setup (with the demo showing a prompt to reload the correct character), while slide 52 notes that the character must first be loaded in-game before relevant data can be served.

Later, in a demonstration featuring Ghostface colliding with an ice clone, simply altering the initial spacing changed the resulting reaction. This illustrates that reproducing complex fighting-game interactions often requires capturing spatial positioning and action timing alongside raw button sequences. [Pages 45–53 · Scripting test cases](https://media.gdcvault.com/gdc2025/Slides/Palmer-Campbell_Etienne_MissionKontrolRevolutionizing.pdf#page=45)



## An acceptance test for your own UE project

Teams looking to validate a similar workflow in their own development builds can run a straightforward two-character attack exercise: define both fighters' exact positions, facing directions, abilities used, and the offset in simulation frames between their inputs. Start by asking a colleague outside the combat programming team to import the setup from an empty scene and reproduce the exact same hit. Next, substitute a different character to see whether the tool can clearly indicate which precondition changed. Track two key metrics during the test: the elapsed time from receiving the bug report to achieving the first successful reproduction, and how many times out of ten consecutive replays produce the identical outcome. The first metric evaluates workflow friction, while the second tests whether actions and initial states are described completely enough—the very foundation that enables the speaker's eventual batch smoke tests built on reusable individual scripts. [Pages 54–58 · Reusing scripts](https://media.gdcvault.com/gdc2025/Slides/Palmer-Campbell_Etienne_MissionKontrolRevolutionizing.pdf#page=54)

(Note: The technical details above are drawn from Etienne Palmer-Campbell’s 59-page public conference PDF, including per-slide speaker notes, demo cues, and the Q&A transition. All described demo behaviors follow the speaker's written notes; live improvised remarks and audience Q&A require consulting the conference video recording.) [Conference PDF](https://media.gdcvault.com/gdc2025/Slides/Palmer-Campbell_Etienne_MissionKontrolRevolutionizing.pdf) · [Conference recording](https://gdcvault.com/play/1035569/Tools-Summit-Mission-Kontrol-Revolutionizing)
