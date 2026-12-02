---
title: "SiteBrowserIdentityOptions"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteContext"
description: "Describes the site browser identity options contract."
displayPath: "SiteContext"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/SiteContext/interfaces/SiteBrowserIdentityOptions.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/SiteContext.ts:134](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L134)

Describes the site browser identity options contract.

## Properties

### clientHints?

> `readonly` `optional` **clientHints?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:142](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L142)

Omit or use `auto` for the Chrome UA’s brand list, or supply a literal Sec-CH-UA header.

### requestHeaderOverrides?

> `readonly` `optional` **requestHeaderOverrides?**: `Readonly`\<`Record`\<`string`, `string`\>\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>Readonly&lt;Record&lt;string, string&gt;&gt;</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:138](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L138)

Literal HTTP header overrides applied to matching HTTPS requests. Names are case-insensitive.

***

### requestHosts?

> `readonly` `optional` **requestHosts?**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:140](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L140)

HTTPS hosts receiving the identity headers. Omit to cover every HTTPS request.

***

### userAgent?

> `readonly` `optional` **userAgent?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:136](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L136)

A complete UA used on every OS, or `chromium` to strip app tokens from the runtime UA.
