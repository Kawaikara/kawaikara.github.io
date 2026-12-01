---
title: "createBundleInfo()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Defined in: src/Main/Functional/Bundle/BundleRuntime.ts:936"
displayPath: "Main/Functional/Bundle/BundleRuntime"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Main/Functional/Bundle/BundleRuntime/functions/createBundleInfo.md"
symbolKind: "Function"
---
> **createBundleInfo**(`bundle`, `source`, `status`, `permissions?`): [`BundleInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BundleInfo/)

Defined in: [src/Main/Functional/Bundle/BundleRuntime.ts:936](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/Functional/Bundle/BundleRuntime.ts#L936)

Creates the bundle info.

## Parameters

### bundle

[`BundleDefinition`](/api/staging/3.0.0/app/Main/Manager/ProviderManager/InternalDeclarations/interfaces/BundleDefinition/)

### source

[`BundleSource`](/api/staging/3.0.0/app/Common/IPC/type-aliases/BundleSource/)

### status

[`BundleStatus`](/api/staging/3.0.0/app/Common/IPC/type-aliases/BundleStatus/)

### permissions?

readonly [`SitePermission`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/SitePermission/)[] = `...`

## Returns

[`BundleInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BundleInfo/)
