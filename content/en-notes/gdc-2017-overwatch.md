---
title: How does Overwatch correct an ability you have already used?
subtitle: A kill cam, an ice wall, and an invulnerability ability distinguish movement correction, hit feedback, and server-authoritative damage.
kind: GDC 精读
group: GDC 2017
categories:
- gdc
- engine
year: '2017'
keywords:
- Overwatch
- netcode
- ECS
- client prediction
- rollback
- network synchronization
- kill cam
speakers:
- Timothy Ford
status: 全场转录精读
related:
- gas-5
- gdc-2017
sources:
- label: GDC Vault session
  url: https://gdcvault.com/play/1024001/-Overwatch-Gameplay-Architecture-and
- label: GDC · official recording
  url: https://www.youtube.com/watch?v=W3aieHjyNvw
- label: Community-hosted machine transcript
  url: https://dklassic.github.io/GDC-transcript/?v=W3aieHjyNvw
---

**GDC 2017 · Timothy Ford · Blizzard Entertainment**\
**Reading material.** This study follows the official recording’s English machine transcript through the closing Q&A, about 63 minutes in. Some short phrases are missing, so the analysis relies on identifiable examples. The official channel uploaded the recording in 2019. The talk belongs to the 2017 conference. [GDC session](https://gdcvault.com/play/1024001/-Overwatch-Gameplay-Architecture-and) · [Official recording](https://www.youtube.com/watch?v=W3aieHjyNvw) · [Time-coded transcript](https://dklassic.github.io/GDC-transcript/?v=W3aieHjyNvw)

Winston leaps on the local client, but the server determines he was frozen first. The player sees him rise and then snap back. Waiting for a server reply before jumping would prevent this error at the cost of making every normal jump feel sluggish. Ford’s high-latency demo poses a more useful question. After showing an action early, what has the client kept that will let it recover and still respond to the player’s newest input? [22:10–24:10 · Winston’s leap](https://www.youtube.com/watch?v=W3aieHjyNvw&t=1330s)

## A kill cam exposes a global variable

The team originally kept input state inside the input system, available through a global accessor. A kill cam introduced two simulation worlds inside one client: the live match and a replay. The replay received a sequence of network data retained by the server and reused the regular network-input path. “Current input” now needed a world argument. The solution was to hold input in a component unique to each world. The input system fills it, and the system that produces player commands reads it at its own update stage. Changing input bindings and changing commands sent to the server now have different, identifiable homes. [09:21–14:48 · Input and the replay world](https://www.youtube.com/watch?v=W3aieHjyNvw&t=561s)

Surface impacts illustrate the same principle. Several weapons can request effects, and a rocket’s scorch mark has to account for smaller marks already present. Weapons register contacts. A dedicated system consumes them before rendering, giving overlap order, budgets, and backlogs one place to inspect. Deferral has a cost, though. The team initially deferred entity creation too, leaving later systems unable to see a newly created entity in the same frame. They changed when creation happens. Ask **which reader needs to see this write, and by what deadline**. [18:27–21:36 · Surface effects](https://www.youtube.com/watch?v=W3aieHjyNvw&t=1107s) · [45:14–46:11 · Entity lifetime](https://www.youtube.com/watch?v=W3aieHjyNvw&t=2714s)

## The server confirms a frame from the past

Use Ford’s frame numbers. The client is on frame 27 when the server’s state for frame 17 arrives. Compare the authoritative result with the saved movement state for frame 17. Simply overwriting the current screen position would discard ten frames of input already acted on. Restore the authoritative frame-17 state and simulate the retained inputs forward to the present. The state history locates the disagreement. The input history supplies a path back to now. Fixed simulation steps and quantization help both ends agree for the same input. As the Q&A explains, several simulation steps can run during one rendered update. [24:15–29:09 · Comparing and replaying](https://www.youtube.com/watch?v=W3aieHjyNvw&t=1455s) · [56:53–58:35 · Simulation and render rates](https://www.youtube.com/watch?v=W3aieHjyNvw&t=3413s)

Two operations revisit the past here. **Owner movement correction** happens locally, restoring a confirmed state and replaying the owner’s inputs. **Server hit testing** considers what the shooter saw at the time. A door or moving platform can block a trace even though it takes no damage, so its historical position can matter. Applying damage also depends on team, eligibility, and ability state. Rewinding an obstruction and changing health take different inputs and execute in different places. Combining both into one hit callback makes failures harder to diagnose. [34:44–37:16 · Rewinding the shot](https://www.youtube.com/watch?v=W3aieHjyNvw&t=2084s)

## Why can a blood effect appear without a change in health?

Ford shows two visually similar failures. An ice wall lifts the shooter, so the client and server use different firing origins. In another example Reaper is already invulnerable when hit. Both can show an early local impact without the server confirming damage. Inspect movement correction and shot timing in the first case, and the target’s ability state in the second. The team also limits rewind at high latency and delays some hit feedback until confirmation to limit how far a defender behind cover can be affected by historical correction. The thresholds in the recording are choices for that project. [38:54–42:14 · Two apparent hits](https://www.youtube.com/watch?v=W3aieHjyNvw&t=2334s)

## An Unreal Engine test for a reproducible prediction error

Make two tests in a GAS firing scenario. In the first, cause a position correction for the shooter, keeping the target stationary and vulnerable. In the second, hold positions fixed while toggling target invulnerability around the firing input. Repeat each at normal latency and at 120 ms. For the same shot, log local input, first visible feedback, server ruling, relevant state on both sides, and final health change.

Two logs that say only “miss” cannot explain the difference. The first needs firing times and the positions each side used. The second needs target state at server resolution. Audit the cancellation conditions for each local effect and verify that one confirmation changes health at most once. Check the actual prediction boundaries in your gameplay ability, projectile, and damage code. Ford presented Overwatch’s own simulation.
