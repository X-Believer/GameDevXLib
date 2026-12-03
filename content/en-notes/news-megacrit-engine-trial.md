---
title: "Why did Mega Crit make a dancing game before switching engines for Slay the Spire 2?"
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

## Which moment is confirmed by a report?

In April 2024, Justin Carter reported on the decision to use Godot for Slay the Spire 2, placing it within the context of Unity's fee-based pricing policy that has sparked concerns about trust. Reading "the team switched engines" easily leads one to assume that all assets, tools, and platforms have been verified. The report confirms the team's choice; however, whether they will be able to consistently produce stable content in the future remains to be seen based on subsequent development records. [Original article from Game Developer](https://www.gamedeveloper.com/business/slay-the-spire-devs-followed-through-on-abandoning-unity)

## What kind of evidence did they obtain in exchange for three weeks?

Casey Yano explained in subsequent answers that the team had never developed a game using Godot before. "Dancing Duelists" was a prototype of a card-building auto-game that the team created over three weeks, serving as a test to assess the feasibility of transitioning to Godot. Reading the team's monthly report from September 2024 reveals another piece of evidence: the sequel has been ported and stabilized, with private testing having lasted approximately four months. The team has shifted its focus to content creation while also optimizing performance and device compatibility. Three weeks is a short development period for a small project, and it cannot be used to estimate the entire migration cycle for the sequel. [Prototype Review](https://megacrit.com/news/2025-2-12-neowsletter-issue-7/) · [Post-移植开发月报](https://www.megacrit.com/news/2024-09-09-neowsletter-issue-2/)

## In your UE project, which stage of the process should be handed over to the prototype?

Choose a skill card that is frequently modified by the planners. Have one colleague modify the values in the candidate engine, and another colleague should obtain the packaged version to reproduce a fixed-input battle. Document the tools used from the time of modification until the results are seen. Determine if any steps require assistance from the original programmer. Successful packaging for the first time proves that a version can be delivered. Only when another person can independently complete the modifications can it be concluded that this pipeline is suitable for daily collaboration. This evaluation method is derived from reports, and the specific procedures should be measured in your own project.
