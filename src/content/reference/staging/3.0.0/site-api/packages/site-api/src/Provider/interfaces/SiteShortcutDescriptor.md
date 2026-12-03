---
title: "SiteShortcutDescriptor"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Provider"
description: "Describes the site shortcut descriptor contract."
displayPath: "Provider"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/Provider/interfaces/SiteShortcutDescriptor.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/Provider.ts:81](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L81)

Describes the site shortcut descriptor contract.

## Properties

### actions?

> `readonly` `optional` **actions?**: readonly [`SiteActionShortcutDescriptor`](/api/staging/3.0.0/site-api/Provider/interfaces/SiteActionShortcutDescriptor/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Provider/interfaces/SiteActionShortcutDescriptor/"><code>readonly SiteActionShortcutDescriptor[]</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:85](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L85)

Provider-local actions added to the shared Shortcut preference page.

### defaultKey?

> `readonly` `optional` **defaultKey?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:83](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L83)

Electron accelerator used until the user supplies an override.
