---
title: "How can draining an event queue faster make the same sound play twice?"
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

The player switches between menus, and the interface should emit a slight sound. If this call triggers the loading of sound effects from the disk, the cursor may also get stuck. This is where Bob Nystrom in "Game Programming Patterns" chose audio as an example for the event queue. After switching to the queue, the menu can return first. But another issue arises: the later the sound system processes two requests, the more likely they are to be synthesized at once. [The three questions raised by the author](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/event-queue.markdown#say-what) · [Section Merging](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/event-queue.markdown#aggregating-requests)

**Reference Material**　The completed reading of the author's repository includes a printed version of the sample code, covering intentions, motivations, object ownership, and further reading. This version is also compared with the C++ source files submitted in the same submission. The design is explained using the original book's fields and flowcharts. The end-of-book capacity test is implemented using the rejection policy defined by this archive. [Author's manuscript](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/event-queue.markdown) · [Author's code](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/code/cpp/event-queue.h)

## What exactly is handed out as the menu?

The synchronization in the book involves receiving audio effect IDs and volume levels, loading audio resources, finding available channels, and then initiating playback. The modified process is as follows: `playSound()` two**value**write pending records `PlayMessage` The audio system will be set up later. `update()` Use the ID in the usage record to retrieve resources and find sound channels. When a call is returned, the gameplay layer only knows that it has made a request. Only the consumer side knows when it is appropriate to execute. This also makes it possible to answer the question of "which sounds are still available in the same batch."[Request Records and Updates](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/event-queue.markdown#sample-code) · [Select channel from the front of the team](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/code/cpp/event-queue.h#L245-L257)

These two fields do not store the entire waveform, the position of the speaker, or references to scene objects. For menu prompts, IDs and volume are sufficient. Consider another requirement: when a bell rings in an exhibition hall, the display stand should move, and the audio system should process it in the next frame. If the sound is to be played at the original location of the bell, the coordinates should be copied during queueing. If the sound should follow the moving bell, then a recognizable identifier should be carried, and a mechanism should be established for handling the situation after the bell disappears. Both behaviors are reasonable, and a generic "play sound" message alone cannot help designers make the right choice. The book uses an example where the world changes before event processing to illustrate this issue, with the bell being a metaphor for this archive. [The state of the world may change](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/event-queue.markdown#the-state-of-the-world-can-change-under-you) · [Lifecycle of messages](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/event-queue.markdown#what-is-the-lifetime-of-the-objects-in-the-queue)

## Don't count the last space as capacity.

The author first uses an array to temporarily store entire batches of requests, and then converts it into a circular buffer that can retrieve individual requests. `head` points to the oldest request, while `tail` indicates the next write position. It is agreed that when the two points are equal, it represents an empty state. If the write pointer encounters the read pointer during advancement, it means the current buffer is full. In this version of the array in the source file, there are 16 slots, so according to this determination, it can hold up to **15 pending requests**. [Ring buffer description](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/event-queue.markdown#a-ring-buffer) · [Capacity, Pointers, and Full Queue Assertions](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/code/cpp/event-queue.h#L225-L241)

There are two scenarios: a full queue and the absence of a channel. The former occurs at the production end, where assertions are used to check boundaries, and it is mentioned that expansion is possible if needed. However, no demonstration code for rejection, overwriting, or retry policies in the released version is provided. The latter scenario occurs at the consumption end, where a return is made if no empty channel is found, while the read pointer remains in place. This oldest request will be blocked before subsequent requests. When promising "queue insertion success" to gameplay programmers, it cannot be implied that the item has already been broadcast. [Expansion discussion](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/event-queue.markdown#a-ring-buffer) · [After checking the channels, when to proceed with the head advancement](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/code/cpp/event-queue.h#L245-L257)

## Which time window determines "repetition"?

The merge condition in the book is that **the same SoundId is already in the waiting queue**. The production side scans for items that remain to be processed. When a match is found, the existing volume is updated to the larger value of the two requests, and the original position of the item is retained. This allows the earlier weak prompts to be elevated by the later strong prompts, and the later weak prompts will not lower them. If the earlier request has been fulfilled, the next request with the same ID will be a new item. The boundary is determined by the consumption progress, which may not exactly be a game frame. [Author's Explanation of Merged Windows](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/event-queue.markdown#aggregating-requests)

Here is a detail worth checking when reading the sample code. The manuscript clearly states that the larger value should be taken. The `max(a, b)` function used in the accompanying header file to display the snippet only returns the first parameter, and the method for inserting elements "when no match is found" is described in comments. Treating this instructional snippet as a complete implementation will cause a lighter hint to override a louder request. The following experiment uses Python's actual `max` function to verify the semantics described in the book. [Example Stubs and Omitted Sections](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/code/cpp/event-queue.h#L286-L305)

## Recurable small experiment: The same request, two consumption timing

The circular array has been reduced to three slots, allowing a maximum of two items to wait at a time. Volume is used only for comparison purposes as an integer. This archive has a clear policy for full capacity situations: if the same ID is still pending broadcast, it will be merged as usual. If the slot is full and a new ID arrives, it will be rejected and recorded. For ease of reading, the pending items are represented below using a dictionary in Python 3.7 or later, with insertion order preserved. The experiment only simulates order and capacity.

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

| timing of consumption | Final Playback Order | rejection |
| --- | --- | --- |
| `simulate(False)` Collect all five items and then broadcast. | Bell 9, Door 2 | light |
| `simulate(True)` First, play the first bell, then handle the remaining requests. | Clock 4, Door 2, Clock 9 | light |

The queue is full when the third request of the first round arrives, but the clock is still available to be upgraded from 4 to 9 in place. The first clock of the second round has already been played, and a space was occupied by a door; later, that clock could only be placed behind the door. If the project requires "audio feedback for each of the two independent operations," then it is necessary to redefine which events allow merging. Simply changing to a larger buffer does not change the meaning of merging.

In UE, to replicate the process, these five inputs can be executed in two explicit stages of the same game thread. The moments of request, merging, rejection, and playback should be recorded separately. After introducing a work thread, concurrent protection must also be addressed separately. The author only discussed the conditions required for thread-to-thread handover in this chapter. Compared to "Knockout City," McEvoy was concerned with who within the same event can see the writes that need to be submitted across components. Nystrom determined which requests the service will pick up later, and which requests are considered the same event before picking them up. [Discussion on thread transfer in the original book](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/event-queue.markdown#spanning-threads) · [In-depth reading of "Knockout City" within the platform](/notes/gdc-2022-knockout-city/)
