---
title: "SiteContextFactory"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Defined in: src/Main/Functional/Bundle/Provider/SiteRuntime.ts:86"
displayPath: "Main/Functional/Bundle/Provider/SiteRuntime"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Main/Functional/Bundle/Provider/SiteRuntime/type-aliases/SiteContextFactory.md"
symbolKind: "Type Alias"
---
> **SiteContextFactory** = (`runtime`, `permissions`) => `Promise`\<[`SiteContext`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteContext/)\>

Defined in: [src/Main/Functional/Bundle/Provider/SiteRuntime.ts:86](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/Functional/Bundle/Provider/SiteRuntime.ts#L86)

Defines the site context factory type.

## Parameters

### runtime

[`SiteRuntimeProfile`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/SiteRuntimeProfile/)

### permissions

`ReadonlySet`\<`string`\>

## Returns

`Promise`\<[`SiteContext`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteContext/)\>
