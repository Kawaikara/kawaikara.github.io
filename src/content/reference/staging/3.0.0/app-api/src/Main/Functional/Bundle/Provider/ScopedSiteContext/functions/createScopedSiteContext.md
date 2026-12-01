---
title: "createScopedSiteContext()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Defined in: src/Main/Functional/Bundle/Provider/ScopedSiteContext.ts:12"
displayPath: "Main/Functional/Bundle/Provider/ScopedSiteContext"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Main/Functional/Bundle/Provider/ScopedSiteContext/functions/createScopedSiteContext.md"
symbolKind: "Function"
---
> **createScopedSiteContext**(`source`): [`ScopedSiteContext`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/ScopedSiteContext/interfaces/ScopedSiteContext/)

Defined in: [src/Main/Functional/Bundle/Provider/ScopedSiteContext.ts:12](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/Functional/Bundle/Provider/ScopedSiteContext.ts#L12)

Prevents late outgoing cleanup from navigating, authenticating, or mutating a successor.

## Parameters

### source

[`SiteContext`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteContext/)

## Returns

[`ScopedSiteContext`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/ScopedSiteContext/interfaces/ScopedSiteContext/)
