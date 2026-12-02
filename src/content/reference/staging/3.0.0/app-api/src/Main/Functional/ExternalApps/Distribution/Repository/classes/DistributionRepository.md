---
title: "DistributionRepository"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Loads a small, source-scoped cache and never turns presentation into authorization."
displayPath: "Main/Functional/ExternalApps/Distribution/Repository"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/ExternalApps/Distribution/Repository/classes/DistributionRepository.md"
symbolKind: "Class"
---
Defined in: [src/Main/Functional/ExternalApps/Distribution/Repository.ts:41](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/Distribution/Repository.ts#L41)

Loads a small, source-scoped cache and never turns presentation into authorization.

## Constructors

### Constructor

> **new DistributionRepository**(`directory`, `read?`, `testOrigin?`): `DistributionRepository`

Defined in: [src/Main/Functional/ExternalApps/Distribution/Repository.ts:47](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/Distribution/Repository.ts#L47)

#### Parameters

##### directory

`string`

Private app-owned cache directory, independent of registration state.

##### read?

(`url`, `maxBytes`, `testOrigin?`) => `Promise`\<`Buffer`\<`ArrayBufferLike`\>\>

Injectable bounded reader; production uses credential-free public HTTPS.

##### testOrigin?

`string`

Optional explicit loopback fixture origin, with a separate cache directory.

#### Returns

`DistributionRepository`

## Properties

### directory

> `private` `readonly` **directory**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/Distribution/Repository.ts:48](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/Distribution/Repository.ts#L48)

Private app-owned cache directory, independent of registration state.

### read

> `private` `readonly` **read**: (`url`, `maxBytes`, `testOrigin?`) => `Promise`\<`Buffer`\<`ArrayBufferLike`\>\> = `readPublicResource`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>(url, maxBytes, testOrigin?) =&gt; Promise&lt;Buffer&lt;ArrayBufferLike&gt;&gt;</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/Distribution/Repository.ts:49](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/Distribution/Repository.ts#L49)

Injectable bounded reader; production uses credential-free public HTTPS.

Downloads a bounded metadata/image buffer; large installer bytes use a separate streaming path.

#### Parameters

##### url

`string`

##### maxBytes

`number`

##### testOrigin?

`string`

#### Returns

`Promise`\<`Buffer`\<`ArrayBufferLike`\>\>

***

### testOrigin?

> `private` `readonly` `optional` **testOrigin?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/Distribution/Repository.ts:51](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/Distribution/Repository.ts#L51)

Explicit process-local fixture origin; absent in normal runs.

## Methods

### load()

> **load**(`source`, `expectedId?`): `Promise`\<[`DistributionRecord`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/Distribution/Repository/interfaces/DistributionRecord/)\>

Defined in: [src/Main/Functional/ExternalApps/Distribution/Repository.ts:54](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/Distribution/Repository.ts#L54)

Fetches a descriptor/icon; valid cached metadata remains usable when offline.

#### Parameters

##### source

`string`

##### expectedId?

`string`

#### Returns

`Promise`\<[`DistributionRecord`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/Distribution/Repository/interfaces/DistributionRecord/)\>
