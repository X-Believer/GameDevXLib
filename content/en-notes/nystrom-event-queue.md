---
title: "Why Reading an Event Queue Faster Makes the Same Sound Play Twice"
subtitle: "Reading Bob Nystrom's \"Event Queue,\" carefully examining the lifecycle of playback requests, handling when the queue is full, and merging requests that might be mistaken for duplicate frames."
kind: "文章精读"
group: "游戏架构"
year: "2014"
categories: ["engine", "authors"]
keywords: ["Bob Nystrom", "Robert Nystrom", "Game Programming Patterns", "Event Queue", "Event queue", "Audio request", "ring buffer", "ring buffer", "SoundId", "Message merging", "backpressure", "game loop"]
sourceAuthors: ["Bob Nystrom"]
status: "原文精读"
sources: [{"label": "Bob Nystrom · Event Queue · Author's Public Manuscript", "url": "https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/event-queue.markdown"}, {"label": "Author's C++ Tutorial Code · Circular Buffering and Merging Examples", "url": "https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/code/cpp/event-queue.h#L212-L321"}]
related: ["gdc-2022-knockout-city", "audio-quarles-ducking", "ue-gameplay-timer-cadence"]
---

When a player navigates through a game menu, the interface is expected to respond with a crisp, subtle click. If that playback call happens to trigger loading an audio asset from disk, however, the cursor freezes along with it. That exact bottleneck is why Bob Nystrom chose audio as his introductory example for the Event Queue pattern in Game Programming Patterns. Decoupling the call with a queue lets the menu return control immediately, yet it introduces a counterintuitive side effect: the faster the audio system drains the queue, the more likely two identical requests are to play as two separate sounds—whereas the later the consumer processes them, the greater the chance they collapse into a single playback. [The three questions raised by the author](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/event-queue.markdown#say-what) · [Section Merging](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/event-queue.markdown#aggregating-requests)

This breakdown is based on a complete reading of the typeset chapter in the author's repository—covering intent, motivation, object ownership, and further reading—cross-checked against the C++ source files from the same commit. Below, we trace the design using the original book's fields and control flow, concluding with a runnable capacity experiment that applies a custom rejection policy defined by this archive. [Author's manuscript](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/event-queue.markdown) · [Author's code](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/code/cpp/event-queue.h)

<span id="what-exactly-is-handed-out-as-the-menu" aria-hidden="true"></span>

## What Exactly Does the Menu Hand Off?

In the book's initial synchronous implementation, a single call takes an audio effect ID and volume, loads the resource from disk, locates a free hardware channel, and immediately starts playback. After refactoring to an event queue, playSound() narrows its job down to packing those two values into a pending PlayMessage record and returning right away. Later, during update(), the audio system reads the ID from that record to resolve the asset and claim a channel. Once playSound() returns, the gameplay layer only knows that its request has been submitted; only the consumer knows when execution is actually possible. As a useful byproduct, this structure also makes "which sounds are currently waiting in the same batch" an answerable runtime query. [Request Records and Updates](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/event-queue.markdown#sample-code) · [Select channel from the front of the team](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/code/cpp/event-queue.h#L245-L257)

Notice what those two fields leave out: PlayMessage stores neither the raw waveform, nor the emitter's spatial coordinates, nor a reference to any scene object. For non-positional UI menu clicks, an ID and a volume level are plenty. Now consider a slightly richer hypothetical scenario: a bell rings inside an exhibition hall, its display stand begins moving immediately afterward, and the audio system does not process the queued message until the next frame. Designers face an explicit choice here. If the chime should stay anchored where the bell was struck, the caller must copy the coordinates at enqueue time. If the sound should track the moving stand, the message must carry a lookup identifier along with a rule for what happens if the bell is destroyed before playback. Both behaviors are valid, and a generic "play sound" message cannot decide between them on the designer's behalf. The book illustrates this problem with a world that mutates before event processing; the exhibition bell is an analogy introduced by this archive. [The state of the world may change](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/event-queue.markdown#the-state-of-the-world-can-change-under-you) · [Lifecycle of messages](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/event-queue.markdown#what-is-the-lifetime-of-the-objects-in-the-queue)

<span id="dont-count-the-last-space-as-capacity" aria-hidden="true"></span>

## Don't Count the Last Slot as Capacity

Rather than shifting entire batches of data around, the author starts with a plain array for batch storage and evolves it into a ring buffer that dequeues individual requests. In this layout, head points to the oldest pending request, while tail marks the next open write slot. When head equals tail, the buffer is defined as empty; when advancing the write pointer by one step would collide with the read pointer, the buffer is treated as full. Because the array in this version of the C++ source allocates 16 slots, that empty-vs-full rule caps the actual capacity at 15 pending requests. [Ring buffer description](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/event-queue.markdown#a-ring-buffer) · [Capacity, Pointers, and Full Queue Assertions](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/code/cpp/event-queue.h#L225-L241)

In practice, a full queue and a lack of free audio channels are two distinct failure modes occurring at opposite ends of the pipeline. Queue overflow happens on the producer side: the book's sample code checks capacity bounds with assertions and notes that the buffer can be expanded dynamically if needed, though it leaves out production policies for rejection, overwriting, or retries. Channel starvation happens on the consumer side: if the audio system dequeues a request only to find every hardware channel busy, it simply returns early without advancing the read pointer. That oldest unplayed request remains parked at the front of the queue, blocking everything behind it. Consequently, promising gameplay programmers that "enqueueing succeeded" must never be conflated with promising that the sound has actually played. [Expansion discussion](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/event-queue.markdown#a-ring-buffer) · [After checking the channels, when to proceed with the head advancement](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/code/cpp/event-queue.h#L245-L257)



## Which Time Window Determines "Repetition"?

Returning to the central question of why a sound plays once or twice, the book defines a straightforward merge rule: a request counts as a duplicate if the exact same SoundId is already sitting in the pending queue. Whenever a new request arrives, the producer scans the unconsumed items currently waiting; upon finding a matching ID, it leaves the entry in its original queue slot and updates its volume to the larger of the old and new values. This ensures an early, quiet cue gets boosted by a louder follow-up, while a subsequent quieter cue will not drag that volume back down. Conversely, once the consumer has already pulled the earlier request off the queue, the very next call with that same ID is treated as a brand-new item. What defines the deduplication window, therefore, is the consumer's read progress—not necessarily the tidy boundary of a single game frame. [Author's Explanation of Merged Windows](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/event-queue.markdown#aggregating-requests)

There is, however, an easy-to-miss discrepancy in the accompanying source files worth verifying. While the manuscript prose explicitly specifies taking the larger volume on a merge, the helper max(a, b) shown in the sample header snippet simply returns its first argument, and the logic for enqueueing when no match is found is replaced with a comment. Copying that instructional snippet verbatim as a complete implementation would allow a softer follow-up cue to overwrite a louder pending request. To faithfully verify the merge semantics described in the book's prose, the experiment below uses Python's standard max function. [Example Stubs and Omitted Sections](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/code/cpp/event-queue.h#L286-L305)

<span id="recurable-small-experiment-the-same-request-two-consumption-timing" aria-hidden="true"></span>

## A Reproducible Mini-Experiment: One Request Stream, Two Consumption Timings

To make the behavior easy to trace by hand, let us shrink the circular array down to 3 slots, which allows at most 2 pending items at a time under the one-empty-slot rule. Volume is simplified to integers used purely for comparison, and this archive adds an explicit overflow policy for full-queue arrivals: if a matching ID is already pending, merge it in place as usual; if the queue is full and a new ID arrives, reject and log it. For readability, the script below uses a Python 3.7+ dictionary—which preserves insertion order—to simulate queue order and capacity bounds.

```python
def simulate(play_first):
    pending = {}
    played, refused = [], []
    requests = [("钟", 4), ("门", 2), ("钟", 9), ("钟", 3), ("灯", 7)]  # The original labels mean bell, door and lamp.

    for i, (sound, volume) in enumerate(requests):
        if sound in pending:  # Update the pending entry without changing its order.
            pending[sound] = max(pending[sound], volume)
        elif len(pending) < 2:
            pending[sound] = volume
        else:
            refused.append(sound)  # Overflow policy for this experiment.

        if i == 0 and play_first:  # The only condition that changes.
            played.append((sound, pending.pop(sound)))

    return played + list(pending.items()), refused
```

Changing nothing except when the consumer reads the first item produces two distinct outcomes:

| timing of consumption | Final Playback Order | rejection |
| --- | --- | --- |
| `simulate(False)` Collect all five items and then broadcast. | Bell 9, Door 2 | light |
| `simulate(True)` First, play the first bell, then handle the remaining requests. | Clock 4, Door 2, Clock 9 | light |

In the first run, the queue is already full when the third request (Bell, volume 9) arrives, yet because the earlier Bell is still waiting in line, it merges in place—upgrading from 4 to 9, absorbing the later Bell at volume 3, and leaving only the new Lamp request rejected for lack of space. In the second run, the consumer drains and plays the initial Bell (volume 4) right after it enters the queue, freeing a slot; Door claims the front position, so when Bell (volume 9) arrives later, the previous bell is long gone and the new request must queue up behind Door, causing the bell to ring twice. If a project strictly requires that two independent player actions always produce two distinct audio cues, the team must redefine which events are eligible for merging—merely allocating a larger buffer will not alter what merging means.

To reproduce and instrument this flow in Unreal Engine, you can feed these five inputs across two explicit phases on the same game thread, logging timestamps separately for enqueueing, merging, rejection, and playback. Once you introduce a dedicated worker thread to drain the queue, concurrent access protection must be engineered separately; Nystrom's chapter covers only the baseline conditions required for thread-to-thread handoff. Contrasted with Knockout City, McEvoy's architecture focuses on who can observe pending cross-component writes within the same event step, whereas Nystrom's queue governs which requests a service will pick up later—and which requests count as the same event before they get picked up. [Discussion on thread transfer in the original book](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/event-queue.markdown#spanning-threads) · [In-depth reading of "Knockout City" within the platform](/notes/gdc-2022-knockout-city/)
