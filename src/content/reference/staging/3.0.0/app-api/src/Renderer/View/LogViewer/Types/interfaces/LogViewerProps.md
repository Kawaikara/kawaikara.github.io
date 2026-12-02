---
title: "LogViewerProps"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Describes the log viewer props contract."
displayPath: "Renderer/View/LogViewer/Types"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Renderer/View/LogViewer/Types/interfaces/LogViewerProps.md"
symbolKind: "Interface"
---
Defined in: [src/Renderer/View/LogViewer/Types.ts:40](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/LogViewer/Types.ts#L40)

Describes the log viewer props contract.

## Properties

### detached?

> `readonly` `optional` **detached?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Renderer/View/LogViewer/Types.ts:48](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/LogViewer/Types.ts#L48)

Whether the same viewer is hosted in a separate native window.

### locale

> `readonly` **locale**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Renderer/View/LogViewer/Types.ts:44](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/LogViewer/Types.ts#L44)

The resolved application locale value.

***

### messages

> `readonly` **messages**: [`LogViewerMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/LogViewerMessages/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/LogViewerMessages/"><code>LogViewerMessages</code></a></span>

Defined in: [src/Renderer/View/LogViewer/Types.ts:42](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/LogViewer/Types.ts#L42)

The localized messages value.

***

### onClose

> `readonly` **onClose**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Renderer/View/LogViewer/Types.ts:46](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/LogViewer/Types.ts#L46)

Callback used to close the viewer.

#### Returns

`void`

***

### onToggleDetached?

> `readonly` `optional` **onToggleDetached?**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Renderer/View/LogViewer/Types.ts:50](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/LogViewer/Types.ts#L50)

Moves the viewer between its embedded and detached hosts.

#### Returns

`void`
