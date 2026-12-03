---
title: "MpvSeekQueue"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Latest-target-wins seeks with silent previews and one final playback restart."
displayPath: "Renderer/View/Video/Playback/MpvSeekQueue"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Renderer/View/Video/Playback/MpvSeekQueue/classes/MpvSeekQueue.md"
symbolKind: "Class"
---
Defined in: [src/Renderer/View/Video/Playback/MpvSeekQueue.ts:76](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Video/Playback/MpvSeekQueue.ts#L76)

Latest-target-wins seeks with silent previews and one final playback restart.

## Constructors

### Constructor

> **new MpvSeekQueue**(`getPlayer`, `isPlaying`, `canResume`, `onError`): `MpvSeekQueue`

Defined in: [src/Renderer/View/Video/Playback/MpvSeekQueue.ts:81](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Video/Playback/MpvSeekQueue.ts#L81)

Uses live refs to prevent an outgoing source from resuming after navigation.

#### Parameters

##### getPlayer

() => [`SeekPlayer`](/api/staging/3.0.0/app/Renderer/View/Video/Playback/MpvSeekQueue/interfaces/SeekPlayer/) \| `null`

Current native element.

##### isPlaying

() => `boolean`

Playback intent before entering temporary seek pause.

##### canResume

() => `boolean`

View/source lifetime fence for playback restoration.

##### onError

(`error`) => `void`

Reports actual native failure rather than silently restarting.

#### Returns

`MpvSeekQueue`

## Properties

### batch?

> `private` `optional` **batch?**: [`SeekBatch`](/api/staging/3.0.0/app/Renderer/View/Video/Playback/MpvSeekQueue/InternalDeclarations/interfaces/SeekBatch/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Renderer/View/Video/Playback/MpvSeekQueue/InternalDeclarations/interfaces/SeekBatch/"><code>SeekBatch</code></a></span>

Defined in: [src/Renderer/View/Video/Playback/MpvSeekQueue.ts:78](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Video/Playback/MpvSeekQueue.ts#L78)

Captured batch, or undefined after cancellation/completion.

### canResume

> `private` `readonly` **canResume**: () => `boolean`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>() =&gt; boolean</code></a></span>

Defined in: [src/Renderer/View/Video/Playback/MpvSeekQueue.ts:87](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Video/Playback/MpvSeekQueue.ts#L87)

View/source lifetime fence for playback restoration.

#### Returns

`boolean`

***

### getPlayer

> `private` `readonly` **getPlayer**: () => [`SeekPlayer`](/api/staging/3.0.0/app/Renderer/View/Video/Playback/MpvSeekQueue/interfaces/SeekPlayer/) \| `null`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Renderer/View/Video/Playback/MpvSeekQueue/interfaces/SeekPlayer/"><code>() =&gt; SeekPlayer | null</code></a></span>

Defined in: [src/Renderer/View/Video/Playback/MpvSeekQueue.ts:83](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Video/Playback/MpvSeekQueue.ts#L83)

Current native element.

#### Returns

[`SeekPlayer`](/api/staging/3.0.0/app/Renderer/View/Video/Playback/MpvSeekQueue/interfaces/SeekPlayer/) \| `null`

***

### isPlaying

> `private` `readonly` **isPlaying**: () => `boolean`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>() =&gt; boolean</code></a></span>

Defined in: [src/Renderer/View/Video/Playback/MpvSeekQueue.ts:85](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Video/Playback/MpvSeekQueue.ts#L85)

Playback intent before entering temporary seek pause.

#### Returns

`boolean`

***

### onError

> `private` `readonly` **onError**: (`error`) => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(error) =&gt; void</code></a></span>

Defined in: [src/Renderer/View/Video/Playback/MpvSeekQueue.ts:89](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Video/Playback/MpvSeekQueue.ts#L89)

Reports actual native failure rather than silently restarting.

#### Parameters

##### error

`unknown`

#### Returns

`void`

## Methods

### cancel()

> **cancel**(): `void`

Defined in: [src/Renderer/View/Video/Playback/MpvSeekQueue.ts:118](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Video/Playback/MpvSeekQueue.ts#L118)

Never resumes a retired source or disposed player.

#### Returns

`void`

***

### drain()

> `private` **drain**(`batch`): `Promise`\<`void`\>

Defined in: [src/Renderer/View/Video/Playback/MpvSeekQueue.ts:125](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Video/Playback/MpvSeekQueue.ts#L125)

Waits for decoded frames and coalesces targets while a native seek is busy.

#### Parameters

##### batch

[`SeekBatch`](/api/staging/3.0.0/app/Renderer/View/Video/Playback/MpvSeekQueue/InternalDeclarations/interfaces/SeekBatch/)

#### Returns

`Promise`\<`void`\>

***

### finish()

> **finish**(): `void`

Defined in: [src/Renderer/View/Video/Playback/MpvSeekQueue.ts:111](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Video/Playback/MpvSeekQueue.ts#L111)

A canceled gesture releases its temporary pause without another seek.

#### Returns

`void`

***

### request()

> **request**(`seconds`, `preview`): `void`

Defined in: [src/Renderer/View/Video/Playback/MpvSeekQueue.ts:93](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Video/Playback/MpvSeekQueue.ts#L93)

Starts or replaces a seek; previews remain paused until final commit.

#### Parameters

##### seconds

`number`

##### preview

`boolean`

#### Returns

`void`
