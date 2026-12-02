---
title: "PictureInPictureSubtitleRuntime"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Serialize Provider creation, live settings changes, and restoration on exit."
displayPath: "Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime/classes/PictureInPictureSubtitleRuntime.md"
symbolKind: "Class"
---
Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts:58](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts#L58)

Serialize Provider creation, live settings changes, and restoration on exit.

## Constructors

### Constructor

> **new PictureInPictureSubtitleRuntime**(`getLegacySelectors`, `onError`): `PictureInPictureSubtitleRuntime`

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts:71](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts#L71)

Supply error reporting and legacy selectors without coupling to managers.

#### Parameters

##### getLegacySelectors

() => readonly `string`[]

Site-specific legacy overlay declarations.

##### onError

(`error`) => `void`

Controller errors must not break PiP or preference saves.

#### Returns

`PictureInPictureSubtitleRuntime`

## Properties

### active?

> `private` `optional` **active?**: [`ActiveSubtitles`](/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime/InternalDeclarations/interfaces/ActiveSubtitles/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime/InternalDeclarations/interfaces/ActiveSubtitles/"><code>ActiveSubtitles</code></a></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts:66](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts#L66)

Active frame adapter.

### factory?

> `private` `optional` **factory?**: [`PictureInPictureSubtitleFactory`](/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime/type-aliases/PictureInPictureSubtitleFactory/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime/type-aliases/PictureInPictureSubtitleFactory/"><code>PictureInPictureSubtitleFactory</code></a></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts:68](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts#L68)

Provider implementation supplied by ProviderManager.

***

### getLegacySelectors

> `private` `readonly` **getLegacySelectors**: () => readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>() =&gt; readonly string[]</code></a></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts:73](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts#L73)

Site-specific legacy overlay declarations.

#### Returns

readonly `string`[]

***

### onError

> `private` `readonly` **onError**: (`error`) => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(error) =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts:75](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts#L75)

Controller errors must not break PiP or preference saves.

#### Parameters

##### error

`unknown`

#### Returns

`void`

***

### pending

> `private` **pending**: `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>Promise&lt;void&gt;</code></a></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts:64](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts#L64)

Lifecycle ordering, independent from native PiP window transitions.

***

### revision

> `private` **revision**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `0`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts:62](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts#L62)

Cancellation revision for pending async factories.

***

### scale

> `private` **scale**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `DEFAULT_PICTURE_IN_PICTURE_SUBTITLE_SCALE`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts:60](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts#L60)

Current preference, also used by the next session.

## Methods

### bind()

> **bind**(`frame`, `isCurrent`): `Promise`\<`void`\>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts:92](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts#L92)

Bind a new player frame; exit/navigation cancels late factory completions.

#### Parameters

##### frame

[`PictureInPictureSubtitleFrame`](/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime/interfaces/PictureInPictureSubtitleFrame/)

##### isCurrent

() => `boolean`

#### Returns

`Promise`\<`void`\>

***

### dispose()

> **dispose**(): `Promise`\<`void`\>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts:203](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts#L203)

Cancel pending factories and restore captions before the viewer returns.

#### Returns

`Promise`\<`void`\>

***

### enqueue()

> `private` **enqueue**(`operation`): `Promise`\<`void`\>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts:216](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts#L216)

Keep a rejected Provider operation from poisoning future lifecycle work.

#### Parameters

##### operation

() => `Promise`\<`void`\>

#### Returns

`Promise`\<`void`\>

***

### releaseActive()

> `private` **releaseActive**(): `Promise`\<`void`\>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts:209](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts#L209)

Remove the adapter before invoking Provider cleanup.

#### Returns

`Promise`\<`void`\>

***

### setFactory()

> **setFactory**(`factory`): `void`

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts:79](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts#L79)

Install the current ProviderManager factory.

#### Parameters

##### factory

[`PictureInPictureSubtitleFactory`](/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime/type-aliases/PictureInPictureSubtitleFactory/) \| `undefined`

#### Returns

`void`

***

### setScale()

> **setScale**(`value`): `Promise`\<`void`\>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts:84](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Window/PictureInPicture/PictureInPictureSubtitleRuntime.ts#L84)

Remember and apply an absolute scale without reconstructing the controller.

#### Parameters

##### value

`number`

#### Returns

`Promise`\<`void`\>
