---
title: "LogDeleteDialogProps"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Describes the log deletion confirmation props contract."
displayPath: "Renderer/View/LogViewer/LogDeleteDialog"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Renderer/View/LogViewer/LogDeleteDialog/interfaces/LogDeleteDialogProps.md"
symbolKind: "Interface"
---
Defined in: [src/Renderer/View/LogViewer/LogDeleteDialog.tsx:13](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/LogViewer/LogDeleteDialog.tsx#L13)

Describes the log deletion confirmation props contract.

## Properties

### busy

> `readonly` **busy**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Renderer/View/LogViewer/LogDeleteDialog.tsx:17](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/LogViewer/LogDeleteDialog.tsx#L17)

Whether deletion is running.

### count

> `readonly` **count**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Renderer/View/LogViewer/LogDeleteDialog.tsx:15](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/LogViewer/LogDeleteDialog.tsx#L15)

The selected log count value.

***

### messages

> `readonly` **messages**: [`LogViewerMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/LogViewerMessages/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/LogViewerMessages/"><code>LogViewerMessages</code></a></span>

Defined in: [src/Renderer/View/LogViewer/LogDeleteDialog.tsx:19](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/LogViewer/LogDeleteDialog.tsx#L19)

The localized messages value.

***

### onCancel

> `readonly` **onCancel**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Renderer/View/LogViewer/LogDeleteDialog.tsx:21](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/LogViewer/LogDeleteDialog.tsx#L21)

Callback used to cancel deletion.

#### Returns

`void`

***

### onConfirm

> `readonly` **onConfirm**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Renderer/View/LogViewer/LogDeleteDialog.tsx:23](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/LogViewer/LogDeleteDialog.tsx#L23)

Callback used to confirm deletion.

#### Returns

`void`
