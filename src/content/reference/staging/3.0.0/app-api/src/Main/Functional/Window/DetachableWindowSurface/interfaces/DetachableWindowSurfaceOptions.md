---
title: "DetachableWindowSurfaceOptions"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "App-owned renderer configuration, independent of its feature's IPC or state."
displayPath: "Main/Functional/Window/DetachableWindowSurface"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Window/DetachableWindowSurface/interfaces/DetachableWindowSurfaceOptions.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Window/DetachableWindowSurface.ts:13](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/DetachableWindowSurface.ts#L13)

App-owned renderer configuration, independent of its feature's IPC or state.

## Properties

### backgroundColor

> `readonly` **backgroundColor**: () => `string`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>() =&gt; string</code></a></span>

Defined in: [src/Main/Functional/Window/DetachableWindowSurface.ts:36](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/DetachableWindowSurface.ts#L36)

Resolves the current detached-window background at creation.

#### Returns

`string`

### document

> `readonly` **document**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Window/DetachableWindowSurface.ts:23](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/DetachableWindowSurface.ts#L23)

Absolute path to the app-owned renderer document.

***

### focusUnderlying

> `readonly` **focusUnderlying**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Window/DetachableWindowSurface.ts:19](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/DetachableWindowSurface.ts#L19)

Restores input to the screen underneath after an embedded close.

#### Returns

`void`

***

### onCloseRequested

> `readonly` **onCloseRequested**: (`contents`) => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(contents) =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Window/DetachableWindowSurface.ts:40](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/DetachableWindowSurface.ts#L40)

Delegates native close requests to the feature's own confirmation policy.

#### Parameters

##### contents

`WebContents`

#### Returns

`void`

***

### onStateChanged

> `readonly` **onStateChanged**: (`contents`, `detached`) => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(contents, detached) =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Window/DetachableWindowSurface.ts:38](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/DetachableWindowSurface.ts#L38)

Updates the feature's renderer state before and after native reparenting.

#### Parameters

##### contents

`WebContents`

##### detached

`boolean`

#### Returns

`void`

***

### parent

> `readonly` **parent**: () => `BrowserWindow`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>() =&gt; BrowserWindow</code></span>

Defined in: [src/Main/Functional/Window/DetachableWindowSurface.ts:17](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/DetachableWindowSurface.ts#L17)

Main window that hosts the embedded surface.

#### Returns

`BrowserWindow`

***

### preload

> `readonly` **preload**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Window/DetachableWindowSurface.ts:21](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/DetachableWindowSurface.ts#L21)

Absolute path to the app-owned preload.

***

### retainOnClose?

> `readonly` `optional` **retainOnClose?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Window/DetachableWindowSurface.ts:15](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/DetachableWindowSurface.ts#L15)

Retain the loaded shell while closed; the feature must suspend its UI through state updates.

***

### size

> `readonly` **size**: [`object`](https://www.typescriptlang.org/docs/handbook/2/functions.html#object)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>object</code></a></span>

Defined in: [src/Main/Functional/Window/DetachableWindowSurface.ts:25](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/DetachableWindowSurface.ts#L25)

Initial and minimum detached sizes, clamped to the current display.

#### height

> `readonly` **height**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Preferred detached height in device-independent pixels.

#### minHeight

> `readonly` **minHeight**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Minimum detached height, limited by the display work area.

#### minWidth

> `readonly` **minWidth**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Minimum detached width, limited by the display work area.

#### width

> `readonly` **width**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Preferred detached width in device-independent pixels.
