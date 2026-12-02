---
title: "ExternalAppCookie"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Cookie snapshot returned only to an approved app over its authenticated transport."
displayPath: "Main/Functional/ExternalApps/ExternalAppAdapter"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/ExternalApps/ExternalAppAdapter/interfaces/ExternalAppCookie.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/ExternalApps/ExternalAppAdapter.ts:8](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppAdapter.ts#L8)

Cookie snapshot returned only to an approved app over its authenticated transport.

## Properties

### domain

> `readonly` **domain**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppAdapter.ts:14](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppAdapter.ts#L14)

Domain supplied by the browser cookie store.

### expirationDate?

> `readonly` `optional` **expirationDate?**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppAdapter.ts:22](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppAdapter.ts#L22)

Unix expiry in seconds, absent for session cookies.

***

### httpOnly

> `readonly` **httpOnly**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppAdapter.ts:20](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppAdapter.ts#L20)

Whether page JavaScript is forbidden from reading the cookie.

***

### name

> `readonly` **name**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppAdapter.ts:10](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppAdapter.ts#L10)

Cookie name.

***

### path

> `readonly` **path**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppAdapter.ts:16](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppAdapter.ts#L16)

Matching request path.

***

### secure

> `readonly` **secure**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppAdapter.ts:18](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppAdapter.ts#L18)

Transport confidentiality restriction.

***

### value

> `readonly` **value**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppAdapter.ts:12](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppAdapter.ts#L12)

Secret value; must never enter logs, deep links or Renderer IPC.
