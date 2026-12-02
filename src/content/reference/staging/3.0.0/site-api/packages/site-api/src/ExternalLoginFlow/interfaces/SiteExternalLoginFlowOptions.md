---
title: "SiteExternalLoginFlowOptions"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · ExternalLoginFlow"
description: "Describes the site external login flow options contract."
displayPath: "ExternalLoginFlow"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/ExternalLoginFlow/interfaces/SiteExternalLoginFlowOptions.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/ExternalLoginFlow.ts:6](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ExternalLoginFlow.ts#L6)

Describes the site external login flow options contract.

## Properties

### action?

> `readonly` `optional` **action?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/ExternalLoginFlow.ts:10](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ExternalLoginFlow.ts#L10)

The action value.

### fallbackLabels?

> `readonly` `optional` **fallbackLabels?**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [packages/site-api/src/ExternalLoginFlow.ts:14](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ExternalLoginFlow.ts#L14)

The fallback labels value.

***

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/ExternalLoginFlow.ts:8](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ExternalLoginFlow.ts#L8)

The ID value.

***

### login

> `readonly` **login**: [`ExternalLoginOptions`](/api/staging/3.0.0/site-api/SiteContext/interfaces/ExternalLoginOptions/) \| (() => [`ExternalLoginOptions`](/api/staging/3.0.0/site-api/SiteContext/interfaces/ExternalLoginOptions/))
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/SiteContext/interfaces/ExternalLoginOptions/"><code>ExternalLoginOptions | (() =&gt; ExternalLoginOptions)</code></a></span>

Defined in: [packages/site-api/src/ExternalLoginFlow.ts:16](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ExternalLoginFlow.ts#L16)

The login value.

***

### selector

> `readonly` **selector**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/ExternalLoginFlow.ts:12](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ExternalLoginFlow.ts#L12)

The selector value.
