---
title: "VideoBackendPresentation"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Presentation policy for the active native or Chromium renderer."
displayPath: "Renderer/View/Video/Presentation"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Renderer/View/Video/Presentation/interfaces/VideoBackendPresentation.md"
symbolKind: "Interface"
---
Defined in: [src/Renderer/View/Video/Presentation.ts:173](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Video/Presentation.ts#L173)

Presentation policy for the active native or Chromium renderer.

## Properties

### backend

> **backend**: [`PlaybackBackend`](/api/staging/3.0.0/app/Renderer/View/Video/Types/type-aliases/PlaybackBackend/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Renderer/View/Video/Types/type-aliases/PlaybackBackend/"><code>PlaybackBackend</code></a></span>

Defined in: [src/Renderer/View/Video/Presentation.ts:175](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Video/Presentation.ts#L175)

Backend whose availability determines the final fallback warning.

### electronGpuAccelerationEnabled

> **electronGpuAccelerationEnabled**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Renderer/View/Video/Presentation.ts:177](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Video/Presentation.ts#L177)

Application-level GPU enablement takes precedence over backend warnings.

***

### fallbackReason?

> `optional` **fallbackReason?**: [`FallbackReason`](/api/staging/3.0.0/app/Renderer/View/Video/Types/type-aliases/FallbackReason/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Renderer/View/Video/Types/type-aliases/FallbackReason/"><code>FallbackReason</code></a></span>

Defined in: [src/Renderer/View/Video/Presentation.ts:181](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Video/Presentation.ts#L181)

Reason Chromium was selected instead of the native backend.

***

### hardwareAccelerationDisabled

> **hardwareAccelerationDisabled**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Renderer/View/Video/Presentation.ts:179](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Video/Presentation.ts#L179)

User-selected software decoding/rendering mode.
