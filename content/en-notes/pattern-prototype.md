---
title: "When You Change a Prototype's Price, Which Shop Items Should Follow?"
subtitle: "Using inheritance, explicit overrides, and zero values as three examples to verify the data prototype lookup rules."
kind: "章节研读"
group: "Game Programming Patterns · 原作者公开书稿"
categories: ["books", "engine", "source"]
sourceAuthors: ["Robert Nystrom"]
keywords: "Prototype Data Prototype Configuration Inheritance Default Value Override"
status: "公开章节选段与实例推演"
sources: [{"label": "Robert Nystrom · Prototypes for Data Modeling", "url": "https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/prototype.markdown#L515-L580"}]
---

When balancing an in-game shop's pricing table, designers frequently manage batches of highly similar items that share most base attributes and differ only in appearance or a few localized parameters. To avoid repeating identical fields across every record, many configuration systems rely on prototype-based lookup mechanisms. However, once an upstream template's value changes, whether downstream items update automatically or retain their existing values depends heavily on strict lookup rules and clear editor feedback.

<span id="query-the-prototype-when-missing-fields-occur" aria-hidden="true"></span>

## Backtracking Through Prototype Relationships for Missing Fields

The original author used several similar characters to illustrate how to reduce redundant configuration: a data object can designate another object as its prototype, and any fields it lacks are retrieved by backtracking along that relationship. Structurally, the prototype link acts as meta-information describing the data rather than a gameplay attribute of the item itself.

This approach works well for templates that share many attributes while requiring only a few independent adjustments. Updating a shared property on the top-level prototype automatically propagates the new value to every derived object that has not declared that field locally. The trade-off is reduced transparency—as chains grow, the exact origin of a resolved value becomes less immediately obvious to the person inspecting the data.

<span id="free-samples-are-the-coverage-value" aria-hidden="true"></span>

## Distinguishing Missing Fields from Explicit Zero Overrides

For derived items to respond accurately to prototype price updates, the lookup implementation must separate a missing field from an explicit assignment. In the example built for this archive, three items illustrate this boundary: the basic light costs 20; the blue light inherits from the basic light and only overrides the color; and the exhibition sample light explicitly sets its price to 0. When the basic light's price increases to 24, the blue light shifts to 24 accordingly, while the sample light remains free at 0.

If the lookup code relies on checking whether a read value evaluates to true before deciding to fall back to the prototype, a retail price of 0 will be misread as a missing field, causing the sample light to erroneously inherit the price of 24. Instead, the implementation should explicitly check whether the key exists, and the team must define what empty values and empty lists signify within the project. If empty values or empty lists are blindly treated as instructions to inherit, designers will have no way to clear out unwanted default configurations on derived items.

<span id="let-the-tool-explain-where-a-value-comes-from" aria-hidden="true"></span>

## Surfacing Value Origins and Broken Links in the Editor

To counter the opacity of inherited values, configuration tools should explicitly explain where a resolved property originates. When a designer selects the blue light in the editor, the interface can display "Price 24, from Basic Light," whereas selecting the sample light displays "Price 0, local override."

During verification, setting up a small table to track the prices of these three items before and after modifying the basic light helps confirm that the fallback rules behave as intended. You can also test edge cases by deleting the blue light's prototype or intentionally introducing circular references. When the tool pinpoints the exact location of a broken or circular relationship, the person tuning the numbers can immediately tell whether to fix the upstream template or adjust the current entry. Keep in mind that this analysis applies strictly to configuration lookup; whether the game generates independent, mutable item instances at runtime is a separate architectural decision.
