---
year: ""
keywords: ""
title: "GDC Learning Paths and Project Exercises"
subtitle: "Select speeches based on learning objectives, transforming the speaker's ideas into experiments within UE projects."
kind: "学习路线"
group: "学习路线"
categories: ["gdc", "design"]
status: "学习路线"
sources: [{"label": "GDC Vault Free Catalog", "url": "https://gdcvault.com/free"}, {"label": "GDC Official Video Channel", "url": "https://www.youtube.com/channel/UC0JB7TSe49lg56u6qH8y_MQ"}, {"label": "GDC Interviews and Reports from Game Developer", "url": "https://www.gamedeveloper.com/series/gdc"}]
---

When you are debugging prediction rollbacks for a networked ability or fine-tuning camera occlusion in a third-person prototype, anchoring your GDC viewing to an active problem in your codebase works far better than watching talks at random. If you are building networked abilities, start by tracing a single skill from local player input through server resolution to remote visual feedback; if you are refining third-person feel, capture a reproducible test scene where the camera loses critical sightlines. Once the bottleneck is isolated, follow the matching learning path and use the suggested deliverable to run a minimal verification in your own project.

| Learning objectives | Suggested Order | Resizable project outputs |
| --- | --- | --- |
| GAS and Multiplayer FPS | Overwatch Architecture and Statescript → Rollback → Knockout City | Local, server, and remote responsibility tables for skills, delay and packet loss test records |
| Battle Debugging and Regression | Mission Kontrol → Rollback Conflict Detection | Reproducible combat presets, unified event logs, and records of rejection and cancellation paths |
| Roguelike and Skill Balancing | Left 4 Dead → Interesting Decisions → Slay the Spire | Experiencing rhythm curves, style usage data, and one version-recorded balance adjustment |
| Third-person gameplay experience | 50 Camera Mistakes → Overwatch Audio → ASTRO BOT | Camera boundary test patterns, auditory information priority, and feedback comparison videos |
| UE Rendering Evaluation | Alpha Point → Fortnite | Test scenarios, configurations, and frame rates on target hardware |

As you work through each track, taking structured notes across four specific dimensions helps turn passive viewing into actionable engineering judgment:

1. **Core problem:** Identify which player-facing issue or production bottleneck the team set out to solve.
2. **Reliance conditions:** List the architectural, network, or pipeline conditions the team depended on to make their solution work.
3. **Costs and measurement:** Determine the trade-offs and overhead introduced by the approach, along with how the authors discovered or measured those costs.
4. **Minimal experiment:** Define the smallest experiment inside your own project that can validate whether the idea holds up.

Keeping these four-point logs gives you concrete experimental evidence to cite during technical interviews, allowing you to demonstrate the practical value of a talk through your own test results rather than summarizing slides from memory.

<span id="more-years-and-interviews" aria-hidden="true"></span>

## Exploring Earlier Years and Interviews

To dig into sessions predating modern curated lists, you can use the GDC Vault free catalog, which filters entries by year, topic, and media type all the way back to 1996. [GDC Vault Free Catalog](https://gdcvault.com/free) When citing talks in design docs or postmortems, keep in mind that recordings are sometimes released a few years after the conference itself—for instance, the 2019 Spider-Man AI postmortem was uploaded to the official GDC channel in 2021—so citations should always reference the original conference session year. [GDC Official Video Channel](https://www.youtube.com/channel/UC0JB7TSe49lg56u6qH8y_MQ) Finally, keep in mind that the downloadable slides, audio, video assets, and access permissions provided for each entry in the Vault may vary from talk to talk.

[GDC Interviews and Reports from Game Developer](https://www.gamedeveloper.com/series/gdc)
