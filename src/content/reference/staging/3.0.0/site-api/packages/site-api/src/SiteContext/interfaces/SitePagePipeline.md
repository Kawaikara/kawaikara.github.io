---
title: "SitePagePipeline"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteContext"
description: "Defined in: packages/site-api/src/SiteContext.ts:170"
displayPath: "SiteContext"
section: "site-api"
sourceRef: "8d72d56"
sourcePath: "packages/site-api/src/SiteContext/interfaces/SitePagePipeline.md"
symbolKind: "Interface"
---
Application-owned page pipeline. It centralizes document lifecycle retries,
frame traversal, failure isolation, diagnostics, and teardown for Providers.

## Methods

### dispose()

> **dispose**(): `void`

Defined in: [packages/site-api/src/SiteContext.ts:194](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L194)

**`Internal`**

Kawaikara owns the pipeline lifecycle.

#### Returns

`void`

### execute()

> **execute**\<`T`\>(`id`, `source`, `signal?`, `userGesture?`): `Promise`\<`T`\>

Defined in: [packages/site-api/src/SiteContext.ts:176](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L176)

Executes the operation.

#### Type Parameters

##### T

`T` = `unknown`

#### Parameters

##### id

`string`

##### source

`string`

##### signal?

`AbortSignal`

##### userGesture?

`boolean`

Preserve activation only for operations directly requested by a user, such as playback.

#### Returns

`Promise`\<`T`\>

***

### executeInAllFrames()

> **executeInAllFrames**\<`T`\>(`id`, `source`, `signal?`): `Promise`\<readonly `T`[]\>

Defined in: [packages/site-api/src/SiteContext.ts:184](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L184)

Executes the in all frames.

#### Type Parameters

##### T

`T` = `unknown`

#### Parameters

##### id

`string`

##### source

`string`

##### signal?

`AbortSignal`

#### Returns

`Promise`\<readonly `T`[]\>

***

### on()

> **on**(`phase`, `listener`): [`Disposable`](/api/staging/3.0.0/site-api/Disposable/interfaces/Disposable/)

Defined in: [packages/site-api/src/SiteContext.ts:190](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L190)

Handles the operation.

#### Parameters

##### phase

[`SitePagePhase`](/api/staging/3.0.0/site-api/SiteContext/type-aliases/SitePagePhase/)

##### listener

() => `void` \| `Promise`\<`void`\>

#### Returns

[`Disposable`](/api/staging/3.0.0/site-api/Disposable/interfaces/Disposable/)

***

### refresh()

> **refresh**(`id`): `Promise`\<`void`\>

Defined in: [packages/site-api/src/SiteContext.ts:174](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L174)

Performs the refresh operation.

#### Parameters

##### id

`string`

#### Returns

`Promise`\<`void`\>

***

### register()

> **register**(`injection`): [`Disposable`](/api/staging/3.0.0/site-api/Disposable/interfaces/Disposable/)

Defined in: [packages/site-api/src/SiteContext.ts:172](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L172)

Registers the operation.

#### Parameters

##### injection

[`SitePageInjection`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SitePageInjection/)

#### Returns

[`Disposable`](/api/staging/3.0.0/site-api/Disposable/interfaces/Disposable/)

***

### sendKeyPress()

> **sendKeyPress**(`key`): `void`

Defined in: [packages/site-api/src/SiteContext.ts:192](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L192)

Send one trusted keyboard press to the active page.

#### Parameters

##### key

`string`

#### Returns

`void`
