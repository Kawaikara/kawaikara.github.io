---
title: "ExternalAppInfo"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · ExternalApps"
description: "Public installation and registration snapshot, without native paths or secret data."
displayPath: "ExternalApps"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/ExternalApps/interfaces/ExternalAppInfo.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/ExternalApps.ts:39](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ExternalApps.ts#L39)

Public installation and registration snapshot, without native paths or secret data.

## Properties

### actions

> `readonly` **actions**: readonly [`ExternalAppAction`](/api/staging/3.0.0/site-api/ExternalApps/interfaces/ExternalAppAction/) & `object`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/ExternalApps/interfaces/ExternalAppAction/"><code>readonly ExternalAppAction &amp; object[]</code></a></span>

Defined in: [packages/site-api/src/ExternalApps.ts:49](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ExternalApps.ts#L49)

Adapter actions; missing required grants disable individual functions.

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/ExternalApps.ts:41](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ExternalApps.ts#L41)

Stable application identity.

***

### name

> `readonly` **name**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/ExternalApps.ts:43](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ExternalApps.ts#L43)

Human-readable application name.

***

### registered

> `readonly` **registered**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [packages/site-api/src/ExternalApps.ts:47](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ExternalApps.ts#L47)

True only after the user finalized registration for this descriptor.

***

### version?

> `readonly` `optional` **version?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/ExternalApps.ts:45](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ExternalApps.ts#L45)

Installed version when discoverable.
