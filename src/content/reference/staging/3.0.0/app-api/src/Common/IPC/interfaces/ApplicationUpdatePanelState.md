---
title: "ApplicationUpdatePanelState"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Describes the application update panel state contract."
displayPath: "Common/IPC"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Common/IPC/interfaces/ApplicationUpdatePanelState.md"
symbolKind: "Interface"
---
Defined in: [src/Common/IPC.ts:674](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L674)

Describes the application update panel state contract.

## Properties

### canRetryInstall?

> `readonly` `optional` **canRetryInstall?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Common/IPC.ts:696](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L696)

Whether the existing download can be handed to the installer again without redownloading.

### channel

> `readonly` **channel**: [`ReleaseChannel`](/api/staging/3.0.0/app/Common/BuildConfig/type-aliases/ReleaseChannel/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/BuildConfig/type-aliases/ReleaseChannel/"><code>ReleaseChannel</code></a></span>

Defined in: [src/Common/IPC.ts:680](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L680)

The channel value.

***

### currentVersion

> `readonly` **currentVersion**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:682](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L682)

The current version value.

***

### error?

> `readonly` `optional` **error?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:690](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L690)

The error value.

***

### errorCode?

> `readonly` `optional` **errorCode?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:694](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L694)

A machine-readable updater error code, when provided.

***

### errorStage?

> `readonly` `optional` **errorStage?**: `"install"` \| `"download"` \| `"check"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;install&quot; | &quot;download&quot; | &quot;check&quot;</code></span>

Defined in: [src/Common/IPC.ts:692](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L692)

The update step that failed.

***

### latestVersion?

> `readonly` `optional` **latestVersion?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:684](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L684)

The latest version value.

***

### origin

> `readonly` **origin**: `"manual"` \| `"automatic"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;manual&quot; | &quot;automatic&quot;</code></span>

Defined in: [src/Common/IPC.ts:678](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L678)

The origin value.

***

### phase

> `readonly` **phase**: [`ApplicationUpdatePhase`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationUpdatePhase/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationUpdatePhase/"><code>ApplicationUpdatePhase</code></a></span>

Defined in: [src/Common/IPC.ts:676](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L676)

The phase value.

***

### progress?

> `readonly` `optional` **progress?**: [`ApplicationUpdateProgress`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdateProgress/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdateProgress/"><code>ApplicationUpdateProgress</code></a></span>

Defined in: [src/Common/IPC.ts:688](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L688)

The progress value.

***

### releaseNotes?

> `readonly` `optional` **releaseNotes?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:686](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L686)

The release notes value.
