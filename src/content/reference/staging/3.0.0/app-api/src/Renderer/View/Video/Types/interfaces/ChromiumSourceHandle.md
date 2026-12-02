---
title: "ChromiumSourceHandle"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Describes the chromium source handle contract."
displayPath: "Renderer/View/Video/Types"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Renderer/View/Video/Types/interfaces/ChromiumSourceHandle.md"
symbolKind: "Interface"
---
Defined in: [src/Renderer/View/Video/Types.ts:17](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Video/Types.ts#L17)

Describes the chromium source handle contract.

## Properties

### cancel

> `readonly` **cancel**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Renderer/View/Video/Types.ts:19](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Video/Types.ts#L19)

Cancels pending source validation.

#### Returns

`void`

### hls

> `readonly` **hls**: `Hls` \| `null`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>Hls | null</code></span>

Defined in: [src/Renderer/View/Video/Types.ts:21](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Video/Types.ts#L21)

The hls value.

***

### ready

> `readonly` **ready**: `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>Promise&lt;void&gt;</code></a></span>

Defined in: [src/Renderer/View/Video/Types.ts:23](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Video/Types.ts#L23)

Whether the ready option is enabled.
