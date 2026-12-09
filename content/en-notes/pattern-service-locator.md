---
title: "Silent by Design or Broken by Order: Distinguishing Intentional Muting from Initialization Bugs in a Service Locator"
subtitle: "Empty services keep the caller available at all times, which may allow the forgetful builder to bypass the installation of actual audio services."
kind: "章节研读"
group: "Game Programming Patterns · 原作者公开书稿"
categories: ["books", "engine", "source"]
sourceAuthors: ["Robert Nystrom"]
keywords: "Service Locator - Empty Object - Audio - Service Lifecycle - Log"
status: "公开书稿选节与实例推演"
sources: [{"label": "Original Author's Manuscript · A Null Service and Logging Decorator", "url": "https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/service-locator.markdown#L194-L279"}]
---

<span id="neither-party-needs-to-know-each-other-but-the-service-still-needs-to-be-installed-by-someone" aria-hidden="true"></span>

## A service still needs to be installed

In Game Programming Patterns, Robert Nystrom uses an audio system to illustrate the Service Locator pattern, default null implementations, and decorator wrappers. Calling code interacts strictly with a unified Audio interface and triggers playback through playSound. In the book's accompanying source code, playSound has a void return type. A normal return from this call provides no information about whether playback succeeded, finished, produced audible output, or encountered an error. The default NullAudio implementation performs a no-op, while a LoggedAudio decorator records the request before forwarding it to the wrapped service. Even that log entry only proves a request was made, not that hardware actually played a sound. [Corresponding Sections of the Manuscript](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/service-locator.markdown#L194-L279)

<span id="both-silences-look-the-same-on-the-screen" aria-hidden="true"></span>

## Two Faces of Silence

While the book uses audio to discuss general pattern mechanics, we can consider a contrasting engineering scenario to see where this uniform silence creates blind spots. On a headless server, the application intentionally installs a null audio service to avoid unnecessary overhead where no audio hardware exists. On a standard client, however, an initialization order bug might leave the locator holding its default null implementation when the user triggers the very first UI button click.

In both scenarios, playSound returns cleanly without crashing, and neither produces any sound. If an automated test only checks whether the UI loads and buttons respond without throwing errors, a deliberate server configuration and a broken client startup look identical.

## Observing Routing and Service Types

To tell these two states apart without changing the void interface, observation needs to focus on service registration and request forwarding. First, log or expose the concrete service type held by the locator once startup initialization finishes. Second, wrap the active service in a lightweight test decorator—similar to LoggedAudio—that counts incoming playSound requests during execution.

Comparing the registered service type against the request counter separates two distinct issues: either the UI code failed to issue a playback request at all, or the request was properly dispatched and landed in a silent implementation.

<span id="when-should-tests-fail" aria-hidden="true"></span>

## Mode-Specific Test Assertions

With visibility into both the active implementation and the request count, tests can enforce different expectations depending on the intended runtime mode.

For a standard client build, the first button click after startup is expected to route through a real audio service. If the locator is still pointing to the default null implementation when the expected mode requires a real one, the test fails immediately and reports the active service type. Conversely, for an intentionally muted or server configuration, the test requires no hardware output; verifying that the request forwards cleanly to the null service is enough to pass.

By keeping these checks at the service boundary, the calling code stays clean. Programmers do not need to clutter every button handler with defensive checks to catch silent initialization failures.
