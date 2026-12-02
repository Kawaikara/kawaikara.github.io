---
title: "DistributionCatalog"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Immutable source selections ensure a later click cannot silently switch the artifact or destination."
displayPath: "Main/Functional/ExternalApps/Distribution/Catalog"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/ExternalApps/Distribution/Catalog/classes/DistributionCatalog.md"
symbolKind: "Class"
---
Defined in: [src/Main/Functional/ExternalApps/Distribution/Catalog.ts:14](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/Distribution/Catalog.ts#L14)

Immutable source selections ensure a later click cannot silently switch the artifact or destination.

## Constructors

### Constructor

> **new DistributionCatalog**(`repository`, `openPage`, `prepare`, `platform?`, `arch?`, `testOrigin?`): `DistributionCatalog`

Defined in: [src/Main/Functional/ExternalApps/Distribution/Catalog.ts:28](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/Distribution/Catalog.ts#L28)

Creates a catalog with injected OS operations; no app registration authority is held here.

#### Parameters

##### repository

[`DistributionRepository`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/Distribution/Repository/classes/DistributionRepository/)

Public presentation cache, separate from app registrations.

##### openPage

(`url`) => `Promise`\<`void`\>

OS handoff for an explicitly selected HTTPS guide.

##### prepare

(`preview`, `install`) => `Promise`\<[`DistributionActionResult`](/api/staging/3.0.0/app/Common/ExternalAppDistribution/type-aliases/DistributionActionResult/)\>

Native download/installer service with its own confirmation.

##### platform?

`string` = `process.platform`

Host OS used for target selection.

##### arch?

`string` = `process.arch`

Host process CPU architecture used for exact/universal matching.

##### testOrigin?

`string`

Explicit local test server selected by the native process, never by Renderer.

#### Returns

`DistributionCatalog`

## Properties

### arch

> `private` `readonly` **arch**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `process.arch`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/Distribution/Catalog.ts:41](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/Distribution/Catalog.ts#L41)

Host process CPU architecture used for exact/universal matching.

### busy

> `private` **busy**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `false`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/Distribution/Catalog.ts:26](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/Distribution/Catalog.ts#L26)

Prevents overlapping OS installer/save dialogs from repeated clicks.

***

### openPage

> `private` `readonly` **openPage**: (`url`) => `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>(url) =&gt; Promise&lt;void&gt;</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/Distribution/Catalog.ts:32](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/Distribution/Catalog.ts#L32)

OS handoff for an explicitly selected HTTPS guide.

#### Parameters

##### url

`string`

#### Returns

`Promise`\<`void`\>

***

### platform

> `private` `readonly` **platform**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `process.platform`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/Distribution/Catalog.ts:39](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/Distribution/Catalog.ts#L39)

Host OS used for target selection.

***

### prepare

> `private` `readonly` **prepare**: (`preview`, `install`) => `Promise`\<[`DistributionActionResult`](/api/staging/3.0.0/app/Common/ExternalAppDistribution/type-aliases/DistributionActionResult/)\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/ExternalAppDistribution/type-aliases/DistributionActionResult/"><code>(preview, install) =&gt; Promise&lt;DistributionActionResult&gt;</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/Distribution/Catalog.ts:34](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/Distribution/Catalog.ts#L34)

Native download/installer service with its own confirmation.

#### Parameters

##### preview

[`DistributionPreview`](/api/staging/3.0.0/app/Common/ExternalAppDistribution/interfaces/DistributionPreview/)

##### install

`boolean`

#### Returns

`Promise`\<[`DistributionActionResult`](/api/staging/3.0.0/app/Common/ExternalAppDistribution/type-aliases/DistributionActionResult/)\>

***

### previews

> `private` `readonly` **previews**: `Map`\<`string`, \{ `expires`: `number`; `preview`: [`DistributionPreview`](/api/staging/3.0.0/app/Common/ExternalAppDistribution/interfaces/DistributionPreview/); \}\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/ExternalAppDistribution/interfaces/DistributionPreview/"><code>Map&lt;string, { expires: number; preview: DistributionPreview; }&gt;</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/Distribution/Catalog.ts:16](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/Distribution/Catalog.ts#L16)

Bounded, short-lived capabilities for the trusted application UI.

***

### repository

> `private` `readonly` **repository**: [`DistributionRepository`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/Distribution/Repository/classes/DistributionRepository/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/ExternalApps/Distribution/Repository/classes/DistributionRepository/"><code>DistributionRepository</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/Distribution/Catalog.ts:30](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/Distribution/Catalog.ts#L30)

Public presentation cache, separate from app registrations.

***

### testOrigin?

> `private` `readonly` `optional` **testOrigin?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/Distribution/Catalog.ts:43](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/Distribution/Catalog.ts#L43)

Explicit local test server selected by the native process, never by Renderer.

## Methods

### act()

> **act**(`token`, `action`): `Promise`\<[`DistributionActionResult`](/api/staging/3.0.0/app/Common/ExternalAppDistribution/type-aliases/DistributionActionResult/)\>

Defined in: [src/Main/Functional/ExternalApps/Distribution/Catalog.ts:79](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/Distribution/Catalog.ts#L79)

Uses only a previously previewed descriptor; Renderer never supplies execution paths or URLs.

#### Parameters

##### token

`string`

##### action

`unknown`

#### Returns

`Promise`\<[`DistributionActionResult`](/api/staging/3.0.0/app/Common/ExternalAppDistribution/type-aliases/DistributionActionResult/)\>

***

### preview()

> **preview**(`url`, `expectedId?`): `Promise`\<[`DistributionPreview`](/api/staging/3.0.0/app/Common/ExternalAppDistribution/interfaces/DistributionPreview/)\>

Defined in: [src/Main/Functional/ExternalApps/Distribution/Catalog.ts:46](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/Distribution/Catalog.ts#L46)

Fetches public metadata and selects a host-compatible artifact without executing it.

#### Parameters

##### url

`string`

##### expectedId?

`string`

#### Returns

`Promise`\<[`DistributionPreview`](/api/staging/3.0.0/app/Common/ExternalAppDistribution/interfaces/DistributionPreview/)\>
