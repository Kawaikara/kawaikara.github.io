---
title: "UpdatePanelProps"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Describes the update panel props contract."
displayPath: "Renderer/View/Update/Types"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Renderer/View/Update/Types/interfaces/UpdatePanelProps.md"
symbolKind: "Interface"
---
Defined in: [src/Renderer/View/Update/Types.ts:8](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Update/Types.ts#L8)

Describes the update panel props contract.

## Properties

### initialView?

> `readonly` `optional` **initialView?**: `"status"` \| `"release-notes"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;status&quot; | &quot;release-notes&quot;</code></span>

Defined in: [src/Renderer/View/Update/Types.ts:24](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Update/Types.ts#L24)

The initial view value.

### labels

> `readonly` **labels**: [`object`](https://www.typescriptlang.org/docs/handbook/2/functions.html#object)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>object</code></a></span>

Defined in: [src/Renderer/View/Update/Types.ts:12](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Update/Types.ts#L12)

Copy resolved by Main, never a renderer-side language table.

***

### locale?

> `readonly` `optional` **locale?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Renderer/View/Update/Types.ts:14](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Update/Types.ts#L14)

The locale value.

***

### onDismiss

> `readonly` **onDismiss**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Renderer/View/Update/Types.ts:16](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Update/Types.ts#L16)

Callback used to handle on dismiss.

#### Returns

`void`

***

### onDownload

> `readonly` **onDownload**: () => `void` \| `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void | Promise&lt;void&gt;</code></a></span>

Defined in: [src/Renderer/View/Update/Types.ts:18](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Update/Types.ts#L18)

Callback used to handle on download.

#### Returns

`void` \| `Promise`\<`void`\>

***

### onInstall

> `readonly` **onInstall**: () => `void` \| `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void | Promise&lt;void&gt;</code></a></span>

Defined in: [src/Renderer/View/Update/Types.ts:20](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Update/Types.ts#L20)

Callback used to handle on install.

#### Returns

`void` \| `Promise`\<`void`\>

***

### onRetry

> `readonly` **onRetry**: () => `void` \| `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void | Promise&lt;void&gt;</code></a></span>

Defined in: [src/Renderer/View/Update/Types.ts:22](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Update/Types.ts#L22)

Callback used to handle on retry.

#### Returns

`void` \| `Promise`\<`void`\>

***

### onViewChange?

> `readonly` `optional` **onViewChange?**: (`view`) => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(view) =&gt; void</code></a></span>

Defined in: [src/Renderer/View/Update/Types.ts:28](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Update/Types.ts#L28)

Callback used to handle on view change.

#### Parameters

##### view

`"status"` \| `"release-notes"`

#### Returns

`void`

***

### state

> `readonly` **state**: [`ApplicationUpdatePanelState`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdatePanelState/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdatePanelState/"><code>ApplicationUpdatePanelState</code></a></span>

Defined in: [src/Renderer/View/Update/Types.ts:10](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Update/Types.ts#L10)

The state value.

***

### view?

> `readonly` `optional` **view?**: `"status"` \| `"release-notes"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;status&quot; | &quot;release-notes&quot;</code></span>

Defined in: [src/Renderer/View/Update/Types.ts:26](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Update/Types.ts#L26)

The view value.
