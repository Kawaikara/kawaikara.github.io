---
title: "ExternalAppRegistration"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Persisted registration metadata visible to application settings."
displayPath: "Common/ExternalApps"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Common/ExternalApps/interfaces/ExternalAppRegistration.md"
symbolKind: "Interface"
---
Defined in: [src/Common/ExternalApps.ts:45](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/ExternalApps.ts#L45)

Persisted registration metadata visible to application settings.

## Properties

### appId

> `readonly` **appId**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/ExternalApps.ts:47](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/ExternalApps.ts#L47)

App identity.

### askPermissions?

> `readonly` `optional` **askPermissions?**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [src/Common/ExternalApps.ts:55](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/ExternalApps.ts#L55)

Permissions requiring fresh approval on the next invocation.

***

### fingerprint

> `readonly` **fingerprint**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/ExternalApps.ts:51](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/ExternalApps.ts#L51)

Exact declaration digest; a changed declaration requires approval again.

***

### grants

> `readonly` **grants**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [src/Common/ExternalApps.ts:53](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/ExternalApps.ts#L53)

Individually approved permission IDs; empty is a valid restricted registration.

***

### name

> `readonly` **name**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/ExternalApps.ts:49](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/ExternalApps.ts#L49)

Registered display name.

***

### providers?

> `readonly` `optional` **providers?**: readonly [`ExternalAppProviderGrant`](/api/staging/3.0.0/app/Common/ExternalApps/interfaces/ExternalAppProviderGrant/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/ExternalApps/interfaces/ExternalAppProviderGrant/"><code>readonly ExternalAppProviderGrant[]</code></a></span>

Defined in: [src/Common/ExternalApps.ts:57](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/ExternalApps.ts#L57)

Provider authorizations; legacy app-wide cookies never migrate to these grants.
