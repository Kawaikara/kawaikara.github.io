---
title: "SiteCookieClearOptions"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteContext"
description: "Defined in: packages/site-api/src/SiteContext.ts:98"
displayPath: "SiteContext"
section: "site-api"
sourceRef: "8d72d56"
sourcePath: "packages/site-api/src/SiteContext/interfaces/SiteCookieClearOptions.md"
symbolKind: "Interface"
---
Describes the site cookie clear options contract.

## Extends

- [`SiteCookieQuery`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteCookieQuery/)

## Properties

### domains

> `readonly` **domains**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:94](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L94)

HTTPS host names. A parent host also includes its subdomains.

#### Inherited from

[`SiteCookieQuery`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteCookieQuery/).[`domains`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteCookieQuery/#domains)

### names?

> `readonly` `optional` **names?**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:100](https://github.com/fabyday/kawaikara/blob/8d72d56/SiteContext.ts#L100)

Omit to remove every cookie in the requested domains.
