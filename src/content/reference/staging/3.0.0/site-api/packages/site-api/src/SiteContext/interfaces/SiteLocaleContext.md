---
title: "SiteLocaleContext"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteContext"
description: "Defined in: packages/site-api/src/SiteContext.ts:210"
displayPath: "SiteContext"
section: "site-api"
sourceRef: "8d72d56"
sourcePath: "packages/site-api/src/SiteContext/interfaces/SiteLocaleContext.md"
symbolKind: "Interface"
---
Describes the site locale context contract.

## Properties

### app

> `readonly` **app**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:212](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L212)

Resolved app locale, or system when Electron should use the OS locale.

### plugin

> `readonly` **plugin**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:214](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L214)

Resolved locale for the Bundle that owns the current Provider.

***

### site

> `readonly` **site**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:216](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L216)

Resolved locale for the current site.
