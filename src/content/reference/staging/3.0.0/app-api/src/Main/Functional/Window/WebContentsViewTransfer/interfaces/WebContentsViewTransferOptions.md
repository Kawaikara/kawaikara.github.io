---
title: "WebContentsViewTransferOptions"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Describes the web contents view transfer options contract."
displayPath: "Main/Functional/Window/WebContentsViewTransfer"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Window/WebContentsViewTransfer/interfaces/WebContentsViewTransferOptions.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Window/WebContentsViewTransfer.ts:7](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/WebContentsViewTransfer.ts#L7)

Describes the web contents view transfer options contract.

## Properties

### onTransferred?

> `readonly` `optional` **onTransferred?**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Window/WebContentsViewTransfer.ts:15](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/WebContentsViewTransfer.ts#L15)

Applies host-specific layout after native ownership changes, before painting.

#### Returns

`void`

### sourceWindow?

> `readonly` `optional` **sourceWindow?**: `BrowserWindow`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>BrowserWindow</code></span>

Defined in: [src/Main/Functional/Window/WebContentsViewTransfer.ts:9](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/WebContentsViewTransfer.ts#L9)

The source window value.

***

### targetWindow

> `readonly` **targetWindow**: `BrowserWindow`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>BrowserWindow</code></span>

Defined in: [src/Main/Functional/Window/WebContentsViewTransfer.ts:11](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/WebContentsViewTransfer.ts#L11)

The target window value.

***

### view

> `readonly` **view**: `WebContentsView`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>WebContentsView</code></span>

Defined in: [src/Main/Functional/Window/WebContentsViewTransfer.ts:13](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/WebContentsViewTransfer.ts#L13)

The view value.
