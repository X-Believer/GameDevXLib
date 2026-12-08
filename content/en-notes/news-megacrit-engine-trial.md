---
title: "Before Moving Slay the Spire 2 to Godot, Mega Crit Built a Three-Week Game First"
subtitle: "Placing a report from 2024 back in the development timeline reveals the questions that the prototype answered, as well as things that it has yet to prove."
kind: "行业报道"
group: "Game Developer · 引擎迁移"
categories: ["industry", "engine"]
year: "2024"
sourceAuthors: ["Justin Carter", "Mega Crit"]
keywords: "Slay the Spire 2 Godot Unity Dancing Duelists Migration Production Verification Prototype"
status: "报道与开发团队回顾对读"
related: ["gdc-2019-spire"]
sources: [{"label": "Game Developer · April 2024 Report", "url": "https://www.gamedeveloper.com/business/slay-the-spire-devs-followed-through-on-abandoning-unity"}, {"label": "Mega Crit · Development Progress in September 2024", "url": "https://www.megacrit.com/news/2024-09-09-neowsletter-issue-2/"}, {"label": "Casey Yano Explains the Purpose of Prototypes", "url": "https://megacrit.com/news/2025-2-12-neowsletter-issue-7/"}]
---

Before committing to migrating Slay the Spire 2 to Godot, Mega Crit used a three-week prototype called Dancing Duelists to answer one crucial question: could a team with zero prior Godot experience realistically pull off an engine switch?

<span id="which-moment-is-confirmed-by-a-report" aria-hidden="true"></span>

## What did the April report confirm?

In 2023, the Unity runtime fee controversy shook the game development industry, setting the backdrop for studios reconsidering their tech stacks. By April 2024, Justin Carter reported on Game Developer that Slay the Spire 2 was moving to Godot. [Original article from Game Developer](https://www.gamedeveloper.com/business/slay-the-spire-devs-followed-through-on-abandoning-unity) Yet for a studio with established workflows, changing engines is never just a business decision—it is a high-stakes test of technical feasibility and team collaboration.

<span id="what-kind-of-evidence-did-they-obtain-in-exchange-for-three-weeks" aria-hidden="true"></span>

## What did the three-week prototype test?

In a 2025 team Q&A, co-founder Casey Yano noted that Mega Crit had never used Godot before. Rather than immediately uprooting their flagship sequel, the team spent three weeks building Dancing Duelists, a deckbuilding auto-battler Game Jam prototype released in October 2023. One of its primary goals was to evaluate the feasibility of migrating to Godot. By shipping a self-contained prototype on a tight timeline, they could test the learning curve, core card-game mechanics, and basic build pipelines without risking the main project. [Prototype Review](https://megacrit.com/news/2025-2-12-neowsletter-issue-7/)

While three weeks was enough to validate initial feasibility, migrating the actual sequel naturally required sustained engineering effort. Although the available materials do not specify the exact total duration of Slay the Spire 2's migration, the team's September 2024 monthly update confirmed that the sequel had been ported and stabilized, with private playtesting already underway for about four months. At that point, their focus had shifted toward content creation while ongoing performance and compatibility work continued. [Post-移植开发月报](https://www.megacrit.com/news/2024-09-09-neowsletter-issue-2/)

<span id="in-your-ue-project-which-stage-of-the-process-should-be-handed-over-to-the-prototype" aria-hidden="true"></span>

## Choose a workflow to test in your own project

This approach—validating feasibility with a minimal prototype before committing a flagship project—offers a practical blueprint for any studio weighing an engine change. If you are evaluating a candidate engine for your own Unreal Engine project, try running a targeted workflow walkthrough. Pick a skill card that designers frequently tweak, have one team member modify its values in the candidate engine, and have another team member use a packaged build to reproduce a battle with fixed inputs. Along the way, document every step, the tools involved, and whether the original programmer had to step in. Successfully shipping a first build only proves basic capability; the new engine only supports daily team collaboration once another teammate can independently repeat the modification and verification loop. This exercise is a practical suggestion proposed here rather than a method reported by Mega Crit, and its actual time cost should be measured directly within your own project.
