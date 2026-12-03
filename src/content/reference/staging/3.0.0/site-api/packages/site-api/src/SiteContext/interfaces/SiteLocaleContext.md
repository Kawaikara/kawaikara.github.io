---
title: "SiteLocaleContext"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteContext"
description: "Describes the site locale context contract."
displayPath: "SiteContext"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/SiteContext/interfaces/SiteLocaleContext.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/SiteContext.ts:271](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L271)

Describes the site locale context contract.

## Properties

### app

> `readonly` **app**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:273](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L273)

Resolved app locale, or system when Electron should use the OS locale.

### plugin

> `readonly` **plugin**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:275](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L275)

Resolved locale for the Bundle that owns the current Provider.

***

### site

> `readonly` **site**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:277](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L277)

Resolved locale for the current site.
