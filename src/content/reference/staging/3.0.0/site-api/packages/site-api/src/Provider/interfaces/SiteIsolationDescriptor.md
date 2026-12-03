---
title: "SiteIsolationDescriptor"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Provider"
description: "Describes the site isolation descriptor contract."
displayPath: "Provider"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/Provider/interfaces/SiteIsolationDescriptor.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/Provider.ts:200](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L200)

Describes the site isolation descriptor contract.

## Properties

### defaultBrowserProfile?

> `readonly` `optional` **defaultBrowserProfile?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:205](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L205)

Plugin-local browser profile id used by default. Omit it to isolate the
site in its own persistent Session.

### drm?

> `readonly` `optional` **drm?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:207](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L207)

Marks a DRM integration so the app can warn before sharing its Session.
