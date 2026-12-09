---
title: "Can You Play an Action Game by Ear Alone? Designing Readable Attack Rhythms in Chang Kong An Ying"
subtitle: "From a wave of attacks between two dialogue segments, we can see how auditory-only levels create space for recognition, judgment, and interaction."
kind: "开发者访谈"
group: "AppSo · 天美工作室"
year: "2019"
categories: ["industry", "design"]
sourceAuthors: ["姚莹（AppSo）"]
interviewees: ["腾讯天美工作室《长空暗影》主创团队"]
keywords: "Dark Shadows, Tianmei AppSo, Visually Impaired, Auditory, Level Design, Sound and Image, Prompt Sounds, Rhythm, User Testing"
status: "主创文字访谈专题研读 ·《长空暗影》音频、关卡与玩家测试"
sources: [{"label": "Ivan's AppSo Interview with Tianmei · Missile Phases and Two-round Blind Players Testing", "url": "https://www.ifanr.com/app/1209726", "interview": {"format": "Public Interview Text", "guest": "腾讯天美工作室《长空暗影》主创团队"}}]
---

Imagine closing your eyes and dropping into an aerial dogfight. Radio dialogue crackles through your headphones. Before the voice line finishes, the lock-on warning for a first missile pierces the mix, followed immediately by a second alert that seems to dissolve into a muddy blur. You instinctively pull the stick left, only to fly straight into an incoming warhead from the flank. Watching the replay later, a frustrating question emerges: the audio cue clearly played, so why couldn't your ears and fingers keep up?

<span id="how-much-auditory-time-is-occupied-by-a-wave-of-attacks" aria-hidden="true"></span>

## Making Room for a Warning Between Two Dialogue Segments

This scenario captures the central challenge of pure-audio interaction design. In a public text interview with AppSo, the lead creators at TiMi Studio Group noted that Chang Kong An Ying is an aerial combat game playable entirely by sound without relying on visuals. To refine this eyes-free experience, the team revised a single wave of missiles—positioned between the first and second segments of story dialogue—dozens of times, continuously tweaking missile types, quantities, and launch intervals. At times, they adjusted the timing by just one-tenth of a second (100 milliseconds). [AppSo's Q&A on Level Design for the Team](https://www.ifanr.com/app/1209726) During development, the Shenzhen Association of the Blind also helped organize two playtest rounds with visually impaired players, whose feedback directly overturned several of the team's initial design assumptions. [The creators discuss sound, rhythm, and testing](https://www.ifanr.com/app/1209726)

<span id="there-are-at-least-three-possible-reasons-for-a-failure" aria-hidden="true"></span>

## Three Things to Check After a Missed Dodge

When players stumble in an audio-only combat loop, how should developers diagnose the breakdown? Looking at the mechanics of auditory interaction, we can break a complete combat cycle into four sequential stages: hearing the cue clearly, identifying the direction, executing the action, and hearing the outcome clearly. Around these four stages, a "missed dodge" typically points to three distinct audio debugging paths.

### Spectral and Temporal Masking: Was the Cue Actually Heard?

In pure-audio combat, the player must first succeed at hearing the cue clearly. When consecutive attacks are packed too tightly, acoustic masking easily occurs.

Specifically, the release tail of the first missile's warning tone—or the vocal frequencies of ongoing story dialogue—can overlap with the attack transient of the second missile's alert. Once that initial transient is buried, the human ear struggles to separate the second threat as a distinct event from a continuous stream of noise. This helps explain why the Chang Kong An Ying team spent dozens of iterations tuning the intervals of that specific missile wave, even down to adding or subtracting 100 milliseconds. Such localized adjustments give each warning sound breathing room so cues do not trample one another on the timeline. Of course, a 100-millisecond tweak reflects an isolated tuning step for a specific wave rather than a hard limit of human auditory resolution, nor can it be used to extrapolate a universal player reaction threshold.

### Spatial Cue Breakdown: Heard, But Can You Identify the Direction?

Even if waveforms do not mask each other and the player clears the first hurdle, identifying the direction can still fail.

In a three-dimensional aerial combat space, if the second alert is merely a generic beep—or if its binaural panning and frequency filtering too closely resemble the first—the player registers that a sound occurred without being able to map it to a spatial quadrant in time. Without visual confirmation, directional cues must rely on sharp acoustic differentiation: distinct timbre textures for different vectors, decisive stereo positioning, or pitch envelopes that convey approach velocity. If a cue signals "danger" without encoding clear directional intent right at its onset, the player is left hesitating at a crossroads.

### Execution and Outcome Feedback: Is There Enough Time to Act After Decoding?

Once a player hears the alert and locks onto its direction, they move into executing the action and hearing the outcome clearly. Sometimes, failure stems neither from missing the cue nor misunderstanding the direction, but from auditory decoding consuming too much cognitive bandwidth, leaving the physical input window feeling cramped.

In an eyes-free setup, the moment a player confirms a threat and flicks the stick or presses a button, they need immediate acoustic confirmation—such as the whoosh of an evasive roll or a distinct lock-broken chime—to close the loop of hearing the outcome clearly. If the feedback sound from a prior maneuver lingers too long, or if the valid input window lacks clear auditory boundaries, players cannot establish a steady rhythmic cadence, leading to cascading errors. Crucially, inspecting an audio waveform alone cannot prove whether a player mentally missed a cue or physically reacted too late; pinpointing the root cause requires controlled testing.

<span id="keep-a-piece-of-the-original-recording-to-discuss-the-difficulty-further" aria-hidden="true"></span>

## An A/B Audio Debugging Workflow for Developers

*The proposed test below uses the time window for a dodge input. The interview does not describe how this encounter was mixed.*

Rather than blindly reducing enemy counts or widening parry windows based on intuition when players fail an audio sequence, developers can isolate variables through a structured diagnostic workflow:

Annotate a Multi-Track Timeline: Record the stereo audio output from failed playtest runs and mark three timestamps in your digital audio workstation: the onset of the warning cue, the active input window allowed by the system, and the player's actual physical input.

Run Single-Variable Control Tests: Keep the exact same missile types and attack sequence, then build two isolated test variants. In the first variant, adjust only the time intervals between launches while leaving dialogue volume untouched. In the second variant, revert the launch intervals to their original values and simply lower or mute the background dialogue track.

Capture "First-Ear" Instinctive Feedback: Immediately after each run, ask testers what sound caught their attention first in that split second. Cross-referencing their verbal recall against the two control builds lets you separate cue audibility issues from post-recognition execution bottlenecks.

Only after cleanly separating what the ear failed to catch from what the hand failed to execute can you make grounded decisions on whether to tune down difficulty or trim an attack rhythm.
