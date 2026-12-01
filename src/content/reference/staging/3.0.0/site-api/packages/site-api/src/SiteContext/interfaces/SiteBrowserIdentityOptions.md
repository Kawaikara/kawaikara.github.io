---
title: "SiteBrowserIdentityOptions"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteContext"
description: "Defined in: packages/site-api/src/SiteContext.ts:118"
displayPath: "SiteContext"
section: "site-api"
sourceRef: "8d72d56"
sourcePath: "packages/site-api/src/SiteContext/interfaces/SiteBrowserIdentityOptions.md"
symbolKind: "Interface"
---
Describes the site browser identity options contract.

## Properties

### clientHints?

> `readonly` `optional` **clientHints?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:126](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L126)

Omit or use `auto` for the Chrome UA’s brand list, or supply a literal Sec-CH-UA header.

### requestHeaderOverrides?

> `readonly` `optional` **requestHeaderOverrides?**: `Readonly`\<`Record`\<`string`, `string`\>\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>Readonly&lt;Record&lt;string, string&gt;&gt;</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:122](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L122)

Literal HTTP header overrides applied to matching HTTPS requests. Names are case-insensitive.

***

### requestHosts?

> `readonly` `optional` **requestHosts?**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:124](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L124)

HTTPS hosts receiving the identity headers. Omit to cover every HTTPS request.

***

### userAgent?

> `readonly` `optional` **userAgent?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:120](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L120)

A complete UA used on every OS, or `chromium` to strip app tokens from the runtime UA.
