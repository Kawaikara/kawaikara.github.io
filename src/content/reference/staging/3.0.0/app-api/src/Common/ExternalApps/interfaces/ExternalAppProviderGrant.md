---
title: "ExternalAppProviderGrant"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Durable authorization for one Provider/app pair."
displayPath: "Common/ExternalApps"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Common/ExternalApps/interfaces/ExternalAppProviderGrant.md"
symbolKind: "Interface"
---
Defined in: [src/Common/ExternalApps.ts:19](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/ExternalApps.ts#L19)

Durable authorization for one Provider/app pair.

## Properties

### askPermissions?

> `readonly` `optional` **askPermissions?**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [src/Common/ExternalApps.ts:27](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/ExternalApps.ts#L27)

Permissions requiring fresh approval on the next invocation.

### cookies

> `readonly` **cookies**: `Readonly`\<`Record`\<`string`, [`ExternalAppCookiePolicy`](/api/staging/3.0.0/app/Common/ExternalApps/type-aliases/ExternalAppCookiePolicy/)\>\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/ExternalApps/type-aliases/ExternalAppCookiePolicy/"><code>Readonly&lt;Record&lt;string, ExternalAppCookiePolicy&gt;&gt;</code></a></span>

Defined in: [src/Common/ExternalApps.ts:29](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/ExternalApps.ts#L29)

Cookie decisions keyed by declared permission identity.

***

### enabled

> `readonly` **enabled**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Common/ExternalApps.ts:23](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/ExternalApps.ts#L23)

Whether this Provider may invoke the app.

***

### grants

> `readonly` **grants**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [src/Common/ExternalApps.ts:25](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/ExternalApps.ts#L25)

Independently approved URL permissions.

***

### providerId

> `readonly` **providerId**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/ExternalApps.ts:21](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/ExternalApps.ts#L21)

Provider identity.
