---
title: "SiteCookieQuery"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteContext"
description: "Describes the site cookie query contract."
displayPath: "SiteContext"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/SiteContext/interfaces/SiteCookieQuery.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/SiteContext.ts:100](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L100)

Describes the site cookie query contract.

## Extended by

- [`SiteCookieClearOptions`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteCookieClearOptions/)

## Properties

### domains

> `readonly` **domains**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [packages/site-api/src/SiteContext.ts:102](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteContext.ts#L102)

HTTPS host names. A parent host also includes its subdomains.
