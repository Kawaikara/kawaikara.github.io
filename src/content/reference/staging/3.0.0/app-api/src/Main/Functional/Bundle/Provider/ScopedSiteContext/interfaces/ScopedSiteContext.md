---
title: "ScopedSiteContext"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Provider capabilities whose authority can be revoked before async teardown."
displayPath: "Main/Functional/Bundle/Provider/ScopedSiteContext"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Bundle/Provider/ScopedSiteContext/interfaces/ScopedSiteContext.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Bundle/Provider/ScopedSiteContext.ts:4](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ScopedSiteContext.ts#L4)

Provider capabilities whose authority can be revoked before async teardown.

## Properties

### context

> `readonly` **context**: [`SiteContext`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteContext/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteContext/"><code>SiteContext</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ScopedSiteContext.ts:6](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ScopedSiteContext.ts#L6)

Capabilities given to the Provider and its Plugins.

## Methods

### retire()

> **retire**(): `Promise`\<`void`\>

Defined in: [src/Main/Functional/Bundle/Provider/ScopedSiteContext.ts:8](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ScopedSiteContext.ts#L8)

Revokes authority synchronously and starts only this context's login close.

#### Returns

`Promise`\<`void`\>
