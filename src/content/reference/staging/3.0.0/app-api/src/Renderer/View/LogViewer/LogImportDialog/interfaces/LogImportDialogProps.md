---
title: "LogImportDialogProps"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Describes the staged log import dialog props contract."
displayPath: "Renderer/View/LogViewer/LogImportDialog"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Renderer/View/LogViewer/LogImportDialog/interfaces/LogImportDialogProps.md"
symbolKind: "Interface"
---
Defined in: [src/Renderer/View/LogViewer/LogImportDialog.tsx:27](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/LogViewer/LogImportDialog.tsx#L27)

Describes the staged log import dialog props contract.

## Properties

### busy

> `readonly` **busy**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Renderer/View/LogViewer/LogImportDialog.tsx:33](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/LogViewer/LogImportDialog.tsx#L33)

Whether the import operation is running.

### messages

> `readonly` **messages**: [`LogViewerMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/LogViewerMessages/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/LogViewerMessages/"><code>LogViewerMessages</code></a></span>

Defined in: [src/Renderer/View/LogViewer/LogImportDialog.tsx:31](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/LogViewer/LogImportDialog.tsx#L31)

The localized messages value.

***

### onCancel

> `readonly` **onCancel**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Renderer/View/LogViewer/LogImportDialog.tsx:37](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/LogViewer/LogImportDialog.tsx#L37)

Callback used to cancel the staged import.

#### Returns

`void`

***

### onConfirm

> `readonly` **onConfirm**: (`alias`) => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(alias) =&gt; void</code></a></span>

Defined in: [src/Renderer/View/LogViewer/LogImportDialog.tsx:35](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/LogViewer/LogImportDialog.tsx#L35)

Callback used to confirm the import alias.

#### Parameters

##### alias

`string`

#### Returns

`void`

***

### selection

> `readonly` **selection**: [`object`](https://www.typescriptlang.org/docs/handbook/2/functions.html#object)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>object</code></a></span>

Defined in: [src/Renderer/View/LogViewer/LogImportDialog.tsx:29](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/LogViewer/LogImportDialog.tsx#L29)

The staged native file selection value.

#### inputCount

> `readonly` **inputCount**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

The number of selected input files.

#### status

> `readonly` **status**: `"ready"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;ready&quot;</code></span>

The status value.

#### suggestedAlias?

> `readonly` `optional` **suggestedAlias?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

The suggested alias recovered from an archive, when available.

#### token

> `readonly` **token**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

The opaque pending import token value.
