---
title: "InternalVideoPictureInPictureState"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Describes the internal video picture in picture state contract."
displayPath: "Main/Functional/Window/WindowRuntime"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Window/WindowRuntime/interfaces/InternalVideoPictureInPictureState.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Window/WindowRuntime.ts:10](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/WindowRuntime.ts#L10)

Describes the internal video picture in picture state contract.

## Properties

### disposeDrag?

> `optional` **disposeDrag?**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Window/WindowRuntime.ts:14](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/WindowRuntime.ts#L14)

Removes local PiP pointer listeners and cancels alignment.

#### Returns

`void`

### window

> `readonly` **window**: `BrowserWindow`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>BrowserWindow</code></span>

Defined in: [src/Main/Functional/Window/WindowRuntime.ts:12](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/WindowRuntime.ts#L12)

Native PiP host for the retained Video renderer view.
