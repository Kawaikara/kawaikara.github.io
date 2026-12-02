---
title: "DetachableWindowSurface"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Owns one app surface and its native hosts without reloading the renderer."
displayPath: "Main/Functional/Window/DetachableWindowSurface"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Window/DetachableWindowSurface/classes/DetachableWindowSurface.md"
symbolKind: "Class"
---
Defined in: [src/Main/Functional/Window/DetachableWindowSurface.ts:44](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/DetachableWindowSurface.ts#L44)

Owns one app surface and its native hosts without reloading the renderer.

## Constructors

### Constructor

> **new DetachableWindowSurface**(`options`): `DetachableWindowSurface`

Defined in: [src/Main/Functional/Window/DetachableWindowSurface.ts:65](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/DetachableWindowSurface.ts#L65)

Captures presentation configuration without creating native resources.

#### Parameters

##### options

[`DetachableWindowSurfaceOptions`](/api/staging/3.0.0/app/Main/Functional/Window/DetachableWindowSurface/interfaces/DetachableWindowSurfaceOptions/)

Native host configuration and feature-owned presentation callbacks.

#### Returns

`DetachableWindowSurface`

## Properties

### detachedWindow?

> `private` `optional` **detachedWindow?**: `BrowserWindow`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>BrowserWindow</code></span>

Defined in: [src/Main/Functional/Window/DetachableWindowSurface.ts:48](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/DetachableWindowSurface.ts#L48)

Independent host, present only while detached.

### disposing

> `private` **disposing**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `false`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Window/DetachableWindowSurface.ts:56](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/DetachableWindowSurface.ts#L56)

Prevents close handlers from interfering with teardown.

***

### loading?

> `private` `optional` **loading?**: `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>Promise&lt;void&gt;</code></a></span>

Defined in: [src/Main/Functional/Window/DetachableWindowSurface.ts:50](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/DetachableWindowSurface.ts#L50)

Initial navigation shared by concurrent open commands.

***

### moving?

> `private` `optional` **moving?**: `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>Promise&lt;void&gt;</code></a></span>

Defined in: [src/Main/Functional/Window/DetachableWindowSurface.ts:52](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/DetachableWindowSurface.ts#L52)

Coalesces repeated clicks until native reparenting and painting finish.

***

### options

> `private` `readonly` **options**: [`DetachableWindowSurfaceOptions`](/api/staging/3.0.0/app/Main/Functional/Window/DetachableWindowSurface/interfaces/DetachableWindowSurfaceOptions/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Window/DetachableWindowSurface/interfaces/DetachableWindowSurfaceOptions/"><code>DetachableWindowSurfaceOptions</code></a></span>

Defined in: [src/Main/Functional/Window/DetachableWindowSurface.ts:67](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/DetachableWindowSurface.ts#L67)

Native host configuration and feature-owned presentation callbacks.

***

### retiringWindow?

> `private` `optional` **retiringWindow?**: `BrowserWindow`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>BrowserWindow</code></span>

Defined in: [src/Main/Functional/Window/DetachableWindowSurface.ts:54](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/DetachableWindowSurface.ts#L54)

Keeps the source host alive until the embedded surface is presented.

***

### view?

> `private` `optional` **view?**: `WebContentsView`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>WebContentsView</code></span>

Defined in: [src/Main/Functional/Window/DetachableWindowSurface.ts:46](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/DetachableWindowSurface.ts#L46)

Retained until the viewer is explicitly closed.

***

### visible

> `private` **visible**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `false`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Window/DetachableWindowSurface.ts:58](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/DetachableWindowSurface.ts#L58)

Whether the retained shell is currently presented.

## Methods

### close()

> **close**(): `void`

Defined in: [src/Main/Functional/Window/DetachableWindowSurface.ts:254](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/DetachableWindowSurface.ts#L254)

Closes only this layer and restores input to the unchanged underlying screen.

#### Returns

`void`

***

### dispose()

> **dispose**(): `void`

Defined in: [src/Main/Functional/Window/DetachableWindowSurface.ts:277](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/DetachableWindowSurface.ts#L277)

Releases both the retained renderer and detached host on app shutdown.

#### Returns

`void`

***

### focusEmbedded()

> **focusEmbedded**(): `boolean`

Defined in: [src/Main/Functional/Window/DetachableWindowSurface.ts:94](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/DetachableWindowSurface.ts#L94)

Keeps delayed overlay reveals from stealing keyboard focus from the surface.

#### Returns

`boolean`

***

### isDetached()

> **isDetached**(): `boolean`

Defined in: [src/Main/Functional/Window/DetachableWindowSurface.ts:79](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/DetachableWindowSurface.ts#L79)

Reports whether the retained renderer has its own native host.

#### Returns

`boolean`

***

### isEmbedded()

> **isEmbedded**(): `boolean`

Defined in: [src/Main/Functional/Window/DetachableWindowSurface.ts:84](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/DetachableWindowSurface.ts#L84)

Reports whether the surface currently covers the app overlay.

#### Returns

`boolean`

***

### isVisible()

> **isVisible**(): `boolean`

Defined in: [src/Main/Functional/Window/DetachableWindowSurface.ts:60](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/DetachableWindowSurface.ts#L60)

Exposes presentation state so feature timers can suspend while closed.

#### Returns

`boolean`

***

### layout()

> **layout**(): `void`

Defined in: [src/Main/Functional/Window/DetachableWindowSurface.ts:236](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/DetachableWindowSurface.ts#L236)

Keeps an embedded surface above the menu/preferences and sizes either host.

#### Returns

`void`

***

### move()

> `private` **move**(): `Promise`\<`void`\>

Defined in: [src/Main/Functional/Window/DetachableWindowSurface.ts:164](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/DetachableWindowSurface.ts#L164)

Presents the retained renderer before retiring its old native host.

#### Returns

`Promise`\<`void`\>

***

### notifyState()

> **notifyState**(`detached?`): `void`

Defined in: [src/Main/Functional/Window/DetachableWindowSurface.ts:247](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/DetachableWindowSurface.ts#L247)

Publishes host or feature state without restarting the renderer.

#### Parameters

##### detached?

`boolean` = `...`

#### Returns

`void`

***

### open()

> **open**(): `Promise`\<`void`\>

Defined in: [src/Main/Functional/Window/DetachableWindowSurface.ts:133](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/DetachableWindowSurface.ts#L133)

Opens or focuses the one existing surface.

#### Returns

`Promise`\<`void`\>

***

### owns()

> **owns**(`senderId`): `boolean`

Defined in: [src/Main/Functional/Window/DetachableWindowSurface.ts:71](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/DetachableWindowSurface.ts#L71)

Validates a caller against the actual renderer instance, not its URL alone.

#### Parameters

##### senderId

`number`

#### Returns

`boolean`

***

### prepare()

> **prepare**(): `Promise`\<`void`\>

Defined in: [src/Main/Functional/Window/DetachableWindowSurface.ts:101](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/DetachableWindowSurface.ts#L101)

Loads the shell without exposing a surface or starting feature work.

#### Returns

`Promise`\<`void`\>

***

### toggle()

> **toggle**(): `Promise`\<`void`\>

Defined in: [src/Main/Functional/Window/DetachableWindowSurface.ts:154](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/DetachableWindowSurface.ts#L154)

Moves the existing WebContentsView; no renderer state is serialized or lost.

#### Returns

`Promise`\<`void`\>
