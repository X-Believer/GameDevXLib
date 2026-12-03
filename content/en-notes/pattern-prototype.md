---
title: "Which shop items should change when you edit their prototype’s price?"
subtitle: "Using inheritance, explicit overrides, and zero values as three examples to verify the data prototype lookup rules."
kind: "章节研读"
group: "Game Programming Patterns · 原作者公开书稿"
categories: ["books", "engine", "source"]
sourceAuthors: ["Robert Nystrom"]
keywords: "Prototype Data Prototype Configuration Inheritance Default Value Override"
status: "公开章节选段与实例推演"
sources: [{"label": "Robert Nystrom · Prototypes for Data Modeling", "url": "https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/prototype.markdown#L515-L580"}]
---

## Query the prototype when missing fields occur

The original author used several similar characters to illustrate how to reduce redundant configuration: a data object can designate another object as its prototype, and fields that it does not have can be retrieved by backtracking through relationships. The prototype relationship is a meta-information that describes the data. This rule is suitable for templates with many shared attributes and few independent adjustments, and it also makes the origin of certain result values less intuitive.

## Free samples are the coverage value

In this example of this archive, the basic light costs 20; the blue light only changes color. The sample light in the exhibition is priced at 0. When the basic light price increases to 24, the blue light becomes 24 as well, but the sample light should remain free. If we use the condition "whether the read value is true" to determine whether to revert to the previous state during implementation, the retail price will be considered as a missing field. We should check whether the key exists, and define what empty values and empty lists mean in this project. These should be interpreted as "please inherit," as designers will not be able to clear some default configurations.

## Let the tool explain where a value comes from

When the blue light is selected, the editor displays "Price 24, from Basic Light", while the sample light shows "Price 0, local override". Create a small table to record the changes in the prices of the three sets of products before and after the Basic Light modification. Also, try to delete the blue light prototype or create circular references. The tool can indicate the location of broken relationships, allowing those who adjust the values to determine whether to repair the upstream template or the current entry. The analysis here focuses on configuration lookup; whether independent, modifiable product instances are generated during runtime is another design decision.
