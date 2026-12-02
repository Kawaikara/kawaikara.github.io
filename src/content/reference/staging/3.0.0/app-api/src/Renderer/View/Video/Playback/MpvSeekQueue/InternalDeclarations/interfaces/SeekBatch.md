---
title: "SeekBatch"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "One paused batch, retained between preview seeks until the pointer is released."
displayPath: "Renderer/View/Video/Playback/MpvSeekQueue/InternalDeclarations"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Renderer/View/Video/Playback/MpvSeekQueue/InternalDeclarations/interfaces/SeekBatch.md"
symbolKind: "Interface"
---
Defined in: [src/Renderer/View/Video/Playback/MpvSeekQueue.ts:56](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Video/Playback/MpvSeekQueue.ts#L56)

One paused batch, retained between preview seeks until the pointer is released.

## Properties

### abort

> `readonly` **abort**: `AbortController`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>AbortController</code></span>

Defined in: [src/Renderer/View/Video/Playback/MpvSeekQueue.ts:58](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Video/Playback/MpvSeekQueue.ts#L58)

Revokes native completion observers on source/view changes.

### draining

> **draining**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Renderer/View/Video/Playback/MpvSeekQueue.ts:72](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Video/Playback/MpvSeekQueue.ts#L72)

Prevents concurrent drain loops.

***

### final

> **final**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Renderer/View/Video/Playback/MpvSeekQueue.ts:70](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Video/Playback/MpvSeekQueue.ts#L70)

A pointer release or ordinary seek ends the preview batch.

***

### last?

> `optional` **last?**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Renderer/View/Video/Playback/MpvSeekQueue.ts:66](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Video/Playback/MpvSeekQueue.ts#L66)

Last completed target, to avoid repeating the pointer-up preview.

***

### paused

> **paused**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Renderer/View/Video/Playback/MpvSeekQueue.ts:68](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Video/Playback/MpvSeekQueue.ts#L68)

Whether the pause IPC has completed.

***

### pending?

> `optional` **pending?**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Renderer/View/Video/Playback/MpvSeekQueue.ts:64](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Video/Playback/MpvSeekQueue.ts#L64)

Only the latest unsent target is retained.

***

### player

> `readonly` **player**: [`SeekPlayer`](/api/staging/3.0.0/app/Renderer/View/Video/Playback/MpvSeekQueue/interfaces/SeekPlayer/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Renderer/View/Video/Playback/MpvSeekQueue/interfaces/SeekPlayer/"><code>SeekPlayer</code></a></span>

Defined in: [src/Renderer/View/Video/Playback/MpvSeekQueue.ts:60](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Video/Playback/MpvSeekQueue.ts#L60)

Captured player; never seek a replacement player with an old request.

***

### resume

> `readonly` **resume**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Renderer/View/Video/Playback/MpvSeekQueue.ts:62](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Video/Playback/MpvSeekQueue.ts#L62)

Playback intent before temporary pausing.
