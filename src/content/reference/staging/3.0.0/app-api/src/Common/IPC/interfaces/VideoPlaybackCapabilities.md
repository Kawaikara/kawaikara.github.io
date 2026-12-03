---
title: "VideoPlaybackCapabilities"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Describes the video playback capabilities contract."
displayPath: "Common/IPC"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Common/IPC/interfaces/VideoPlaybackCapabilities.md"
symbolKind: "Interface"
---
Defined in: [src/Common/IPC.ts:988](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L988)

Describes the video playback capabilities contract.

## Properties

### arch

> `readonly` **arch**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:992](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L992)

The arch value.

### electronGpuAccelerationEnabled

> `readonly` **electronGpuAccelerationEnabled**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Common/IPC.ts:996](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L996)

False when app.disableHardwareAcceleration() selected software presentation.

***

### hardwareAccelerationDisabled

> `readonly` **hardwareAccelerationDisabled**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Common/IPC.ts:998](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L998)

True only when MPV_HWDEC explicitly disables native hardware decoding.

***

### nativeBackendAvailable

> `readonly` **nativeBackendAvailable**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Common/IPC.ts:994](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L994)

Whether the native backend available option is enabled.

***

### nativeRenderMode

> `readonly` **nativeRenderMode**: `"software"` \| `"shared-texture"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;software&quot; | &quot;shared-texture&quot;</code></span>

Defined in: [src/Common/IPC.ts:1000](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L1000)

The libmpv presentation pipeline selected for this Video window.

***

### platform

> `readonly` **platform**: `Platform`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>Platform</code></span>

Defined in: [src/Common/IPC.ts:990](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L990)

The platform value.
