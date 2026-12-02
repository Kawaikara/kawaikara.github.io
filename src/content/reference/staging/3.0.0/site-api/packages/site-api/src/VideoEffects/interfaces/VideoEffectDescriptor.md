---
title: "VideoEffectDescriptor"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · VideoEffects"
description: "Trusted Bundle descriptor executed beside the source video, never across frame IPC."
displayPath: "VideoEffects"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/VideoEffects/interfaces/VideoEffectDescriptor.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/VideoEffects.ts:11](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/VideoEffects.ts#L11)

Trusted Bundle descriptor executed beside the source video, never across frame IPC.

## Properties

### factory

> `readonly` **factory**: `string` \| \{ `execution?`: `"page"` \| `"worker"`; `gzipBase64`: `string`; `scale?`: `number`; \}
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string | { execution?: &quot;page&quot; | &quot;worker&quot;; gzipBase64: string; scale?: number; }</code></a></span>

Defined in: [packages/site-api/src/VideoEffects.ts:17](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/VideoEffects.ts#L17)

Async (video, canvas, options) factory returning { render(): Promise<void>, dispose(): void | Promise<void> }.

#### Union Members

`string`

##### Type Literal

\{ `execution?`: `"page"` \| `"worker"`; `gzipBase64`: `string`; `scale?`: `number`; \}

##### execution?

> `readonly` `optional` **execution?**: `"page"` \| `"worker"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;page&quot; | &quot;worker&quot;</code></span>

Opt-in off-main-thread factory. Receives { videoWidth, videoHeight, frame?: VideoFrame } and OffscreenCanvas.

##### gzipBase64

> `readonly` **gzipBase64**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Packaged gzip/base64 factory; App decodes lazily off Main's event loop (64 MiB maximum).

##### scale?

> `readonly` `optional` **scale?**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Worker output dimensions relative to input (1–4, default 2).

***

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/VideoEffects.ts:13](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/VideoEffects.ts#L13)

Namespaced effect identity.

***

### options?

> `readonly` `optional` **options?**: `Readonly`\<`Record`\<`string`, `string` \| `number` \| `boolean`\>\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>Readonly&lt;Record&lt;string, string | number | boolean&gt;&gt;</code></a></span>

Defined in: [packages/site-api/src/VideoEffects.ts:28](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/VideoEffects.ts#L28)

Small, flat settings snapshot passed to the factory; App does not interpret effect-specific keys.

***

### resolveVideo

> `readonly` **resolveVideo**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/VideoEffects.ts:15](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/VideoEffects.ts#L15)

Page-world function expression returning an eligible HTMLVideoElement or null. Plugin owns policy.
