---
title: "How can a null audio service in silent mode hide a startup-order bug?"
subtitle: "Empty services keep the caller available at all times, which may allow the forgetful builder to bypass the installation of actual audio services."
kind: "章节研读"
group: "Game Programming Patterns · 原作者公开书稿"
categories: ["books", "engine", "source"]
sourceAuthors: ["Robert Nystrom"]
keywords: "Service Locator - Empty Object - Audio - Service Lifecycle - Log"
status: "公开书稿选节与实例推演"
sources: [{"label": "Original Author's Manuscript · A Null Service and Logging Decorator", "url": "https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/service-locator.markdown#L194-L279"}]
---

## Neither party needs to know each other, but the service still needs to be installed by someone.

In the book, the locator, default empty service, and the wrapper for recording calls are introduced through audio services. After receiving a unified interface from the caller, either a sound-based implementation, a testing implementation, or a silent implementation can be used. This convenience is precisely the challenge in debugging: a normal return indicating "play completed" might come from an implementation that does not produce any sound at all. [Corresponding Sections of the Manuscript](https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/service-locator.markdown#L194-L279)

## Both silences look the same on the screen

Assuming a silent server is intentionally set up to provide an empty audio service, and a regular client fails to initialize properly, resulting in no actual service being installed before the first sound is pressed. Neither will fail, nor will any sound be heard. If the team only tests whether the entry point can be accessed, they would assume both paths are working correctly. It is possible to record the current service type at startup and use a test wrapper to play requests, allowing for observation of both scenarios where 'no request is made' and where the request goes to a silent service.

## When should tests fail?

Case 1: The first click after the client starts actually uses the real audio service. Case 2: The silent mode does not rely on hardware output. It is sufficient to record any accidental use of the default service in the failed reports during the uncontrolled testing scenarios, while allowing it to exist in the controlled testing scenarios. This distinction maintains the simplicity of the interface while providing clear fault clues.
