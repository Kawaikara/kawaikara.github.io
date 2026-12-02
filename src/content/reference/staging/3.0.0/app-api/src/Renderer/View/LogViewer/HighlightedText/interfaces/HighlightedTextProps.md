---
title: "HighlightedTextProps"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Describes the highlighted text props contract."
displayPath: "Renderer/View/LogViewer/HighlightedText"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Renderer/View/LogViewer/HighlightedText/interfaces/HighlightedTextProps.md"
symbolKind: "Interface"
---
Defined in: [src/Renderer/View/LogViewer/HighlightedText.tsx:4](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/LogViewer/HighlightedText.tsx#L4)

Describes the highlighted text props contract.

## Extends

- `Omit`\<`TextProps`, `"children"`\>

## Indexable

> \[`key`: `string`\]: `any`

> \[`key`: `number`\]: `any`

> \[`key`: `symbol`\]: `any`

## Properties

### locale

> `readonly` **locale**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Renderer/View/LogViewer/HighlightedText.tsx:10](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/LogViewer/HighlightedText.tsx#L10)

The locale used for case-insensitive matching.

### query

> `readonly` **query**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Renderer/View/LogViewer/HighlightedText.tsx:8](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/LogViewer/HighlightedText.tsx#L8)

The search query value.

***

### value

> `readonly` **value**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Renderer/View/LogViewer/HighlightedText.tsx:6](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/LogViewer/HighlightedText.tsx#L6)

The full visible value.
