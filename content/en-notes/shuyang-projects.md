---
title: "Shuyang Xing · UE Learning Project Index"
subtitle: "Explore Shuyang’s public projects by question, from GAS and multiplayer sessions to UI and editor tools."
kind: "项目索引"
group: "Shuyang Xing"
status: "仓库索引"
categories: ["source","engine"]
keywords: ["GAS_Learning_Throne","Learning_FPSMultiplayer","Learning_DedicateServer","GAS_Learning_Aura","EOS_Learning_Blaster","Learning_ActionRoguelike","Learning_FrontendUI","Learning_ExtendEditor","EOS_Learning_MultiplayerPlugin","Learning_Piccolo"]
sources: [{"label":"GAS_Learning_Throne","url":"https://github.com/X-Believer/GAS_Learning_Throne"},{"label":"Learning_FPSMultiplayer","url":"https://github.com/X-Believer/Learning_FPSMultiplayer"},{"label":"Learning_DedicateServer","url":"https://github.com/X-Believer/Learning_DedicateServer"},{"label":"GAS_Learning_Aura","url":"https://github.com/X-Believer/GAS_Learning_Aura"},{"label":"EOS_Learning_Blaster","url":"https://github.com/X-Believer/EOS_Learning_Blaster"},{"label":"Learning_ActionRoguelike","url":"https://github.com/X-Believer/Learning_ActionRoguelike"},{"label":"Learning_FrontendUI","url":"https://github.com/X-Believer/Learning_FrontendUI"},{"label":"Learning_ExtendEditor","url":"https://github.com/X-Believer/Learning_ExtendEditor"},{"label":"EOS_Learning_MultiplayerPlugin","url":"https://github.com/X-Believer/EOS_Learning_MultiplayerPlugin"},{"label":"Learning_Piccolo","url":"https://github.com/X-Believer/Learning_Piccolo"}]
related: ["editor-batch-transform-undo","looman-savegame-identity","gas-8","piccolo-component-overrides"]
---

<span id="about-shuyang" aria-hidden="true"></span>

## About the Developer and Technical Focus

I'm Shuyang Xing, an Unreal Engine game developer. Whenever I run into a multiplayer replication bug, a stubborn Gameplay Ability issue, or an editor tool that bogs down a designer with repetitive clicks, I want to trace exactly what happens between the initial input and the final result. This archive connects those concrete engineering questions to the source code I have read, the experiments I have run, and the developer resources that shaped my approach.

My primary technical interests cover Unreal Engine C++, Blueprints, the Gameplay Ability System (GAS), multiplayer replication and dedicated servers, Epic Online Services (EOS), gameplay UI, and editor tooling.

<span id="choose-a-project-by-the-question-you-want-to-explore" aria-hidden="true"></span>

## Choosing a Project by Development Question

Rather than sorting repositories strictly by tech stack, these project entries are organized around specific development questions. If you are tracing a networked ability from activation to resolution, start with a sample that exposes a clear input and damage result. If you are studying editor tooling, anchor your reading on a single action that a designer regularly repeats.

Each repository in this index is suited for validating a different set of mechanics, so it helps to write down the exact behavior you want to verify before diving into the code:

| Development question | Repositories |
| --- | --- |
| How is an ability granted, blocked and resolved? | [Throne](https://github.com/X-Believer/GAS_Learning_Throne), [Aura](https://github.com/X-Believer/GAS_Learning_Aura) |
| How can two players observe consistent results in the same scene? | [FPS Multiplayer](https://github.com/X-Believer/Learning_FPSMultiplayer), [Dedicated Server](https://github.com/X-Believer/Learning_DedicateServer) |
| How can you debug session handling separately from character gameplay? | [EOS Blaster](https://github.com/X-Believer/EOS_Learning_Blaster), [EOS Multiplayer Plugin](https://github.com/X-Believer/EOS_Learning_MultiplayerPlugin) |
| Which reusable systems can you extract from an action prototype? | [Action Roguelike](https://github.com/X-Believer/Learning_ActionRoguelike) |
| How can player interfaces and editor tools cut repetitive work? | [Frontend UI](https://github.com/X-Believer/Learning_FrontendUI), [Extend Editor](https://github.com/X-Believer/Learning_ExtendEditor) |
| How does an engine assemble different instances from a shared template? | [Learning Piccolo](https://github.com/X-Believer/Learning_Piccolo) · [Read the GAMES104 lecture notes alongside the source](../piccolo-component-overrides/) |

For deeper code walkthroughs, six Dedicated Server studies follow the server build and GameLift integration directly through my commits. [Start with process readiness and session activation](../dedicated-process-and-session/) The Piccolo studies align public GAMES104 lecture notes with the corresponding learning repository, while other course articles explicitly note which subtitles were available during study.

All links in this index lead to public learning projects. The GAS interview questions on this site reference Dan Kestranek’s GASDocumentation sample and identify the exact source revision used for each question. Each project archive also includes corresponding résumé highlights and direct links to the reviewed source revisions. [Browse the portfolio](../../portfolio/)
