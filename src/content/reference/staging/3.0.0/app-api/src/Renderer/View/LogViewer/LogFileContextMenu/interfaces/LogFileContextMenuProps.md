---
title: "LogFileContextMenuProps"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Describes the log file context menu props contract."
displayPath: "Renderer/View/LogViewer/LogFileContextMenu"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Renderer/View/LogViewer/LogFileContextMenu/interfaces/LogFileContextMenuProps.md"
symbolKind: "Interface"
---
Defined in: [src/Renderer/View/LogViewer/LogFileContextMenu.tsx:6](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/LogViewer/LogFileContextMenu.tsx#L6)

Describes the log file context menu props contract.

## Properties

### deleteDisabled

> `readonly` **deleteDisabled**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Renderer/View/LogViewer/LogFileContextMenu.tsx:14](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/LogViewer/LogFileContextMenu.tsx#L14)

Whether deletion is unavailable for the selection.

### messages

> `readonly` **messages**: [`LogViewerMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/LogViewerMessages/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/LogViewerMessages/"><code>LogViewerMessages</code></a></span>

Defined in: [src/Renderer/View/LogViewer/LogFileContextMenu.tsx:16](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/LogViewer/LogFileContextMenu.tsx#L16)

The localized messages value.

***

### onClose

> `readonly` **onClose**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Renderer/View/LogViewer/LogFileContextMenu.tsx:24](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/LogViewer/LogFileContextMenu.tsx#L24)

Callback used to close the menu.

#### Returns

`void`

***

### onDelete

> `readonly` **onDelete**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Renderer/View/LogViewer/LogFileContextMenu.tsx:22](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/LogViewer/LogFileContextMenu.tsx#L22)

Callback used to request deletion.

#### Returns

`void`

***

### onExport

> `readonly` **onExport**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Renderer/View/LogViewer/LogFileContextMenu.tsx:18](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/LogViewer/LogFileContextMenu.tsx#L18)

Callback used to export the selected logs.

#### Returns

`void`

***

### onOpenFolder

> `readonly` **onOpenFolder**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Renderer/View/LogViewer/LogFileContextMenu.tsx:20](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/LogViewer/LogFileContextMenu.tsx#L20)

Callback used to open the owning log folder.

#### Returns

`void`

***

### selectionCount

> `readonly` **selectionCount**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Renderer/View/LogViewer/LogFileContextMenu.tsx:12](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/LogViewer/LogFileContextMenu.tsx#L12)

The selected log count value.

***

### x

> `readonly` **x**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Renderer/View/LogViewer/LogFileContextMenu.tsx:8](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/LogViewer/LogFileContextMenu.tsx#L8)

The viewport x coordinate value.

***

### y

> `readonly` **y**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Renderer/View/LogViewer/LogFileContextMenu.tsx:10](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/LogViewer/LogFileContextMenu.tsx#L10)

The viewport y coordinate value.
