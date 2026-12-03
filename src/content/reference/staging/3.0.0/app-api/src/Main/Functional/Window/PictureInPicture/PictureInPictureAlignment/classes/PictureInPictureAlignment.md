---
title: "PictureInPictureAlignment"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Shared cancellable, critically damped motion for web and local-video PiP."
displayPath: "Main/Functional/Window/PictureInPicture/PictureInPictureAlignment"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Window/PictureInPicture/PictureInPictureAlignment/classes/PictureInPictureAlignment.md"
symbolKind: "Class"
---
Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureAlignment.ts:58](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureAlignment.ts#L58)

Shared cancellable, critically damped motion for web and local-video PiP.

## Constructors

### Constructor

> **new PictureInPictureAlignment**(`window`, `enabled`): `PictureInPictureAlignment`

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureAlignment.ts:63](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureAlignment.ts#L63)

Creates a window-scoped controller without any permanent polling.

#### Parameters

##### window

`BrowserWindow`

Window being aligned.

##### enabled

() => `boolean`

Reads the latest saved toggle for each frame.

#### Returns

`PictureInPictureAlignment`

## Properties

### enabled

> `private` `readonly` **enabled**: () => `boolean`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>() =&gt; boolean</code></a></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureAlignment.ts:67](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureAlignment.ts#L67)

Reads the latest saved toggle for each frame.

#### Returns

`boolean`

### timer?

> `private` `optional` **timer?**: `Timeout`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>Timeout</code></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureAlignment.ts:60](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureAlignment.ts#L60)

Only one scheduled frame can own the window at a time.

***

### window

> `private` `readonly` **window**: `BrowserWindow`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>BrowserWindow</code></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureAlignment.ts:65](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureAlignment.ts#L65)

Window being aligned.

## Methods

### cancel()

> **cancel**(): `void`

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureAlignment.ts:71](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureAlignment.ts#L71)

Interrupts immediately on drag, resize, preference change, or teardown.

#### Returns

`void`

***

### snap()

> **snap**(): `void`

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureAlignment.ts:77](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureAlignment.ts#L77)

Aligns within the monitor containing the center of the released window.

#### Returns

`void`
