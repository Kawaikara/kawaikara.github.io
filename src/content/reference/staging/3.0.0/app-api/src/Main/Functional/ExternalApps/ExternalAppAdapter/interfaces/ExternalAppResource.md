---
title: "ExternalAppResource"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Trusted invocation source, selected by Kawaikara rather than app-controlled parameters."
displayPath: "Main/Functional/ExternalApps/ExternalAppAdapter"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/ExternalApps/ExternalAppAdapter/interfaces/ExternalAppResource.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/ExternalApps/ExternalAppAdapter.ts:26](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/ExternalAppAdapter.ts#L26)

Trusted invocation source, selected by Kawaikara rather than app-controlled parameters.

## Properties

### provider?

> `readonly` `optional` **provider?**: [`ExternalAppProvider`](/api/staging/3.0.0/app/Common/ExternalApps/interfaces/ExternalAppProvider/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/ExternalApps/interfaces/ExternalAppProvider/"><code>ExternalAppProvider</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppAdapter.ts:28](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/ExternalAppAdapter.ts#L28)

Main-selected Provider; absent resources cannot request Provider cookies.

### url

> `readonly` **url**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppAdapter.ts:30](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/ExternalAppAdapter.ts#L30)

Validated Provider URL for this one invocation.

## Methods

### isActive()

> **isActive**(): `boolean`

Defined in: [src/Main/Functional/ExternalApps/ExternalAppAdapter.ts:34](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/ExternalAppAdapter.ts#L34)

Revokes a saved resource when its Provider registration is replaced or removed.

#### Returns

`boolean`

***

### readCookies()

> **readCookies**(): `Promise`\<readonly [`ExternalAppCookie`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppAdapter/interfaces/ExternalAppCookie/)[]\>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppAdapter.ts:32](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/ExternalAppAdapter.ts#L32)

Reads only cookies applicable to this URL in the selected Provider profile.

#### Returns

`Promise`\<readonly [`ExternalAppCookie`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppAdapter/interfaces/ExternalAppCookie/)[]\>
