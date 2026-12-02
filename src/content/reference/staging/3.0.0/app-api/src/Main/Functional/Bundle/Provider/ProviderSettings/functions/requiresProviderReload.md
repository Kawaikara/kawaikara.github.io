---
title: "requiresProviderReload()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Compare effective values so writing an unchanged default never reloads a page."
displayPath: "Main/Functional/Bundle/Provider/ProviderSettings"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Bundle/Provider/ProviderSettings/functions/requiresProviderReload.md"
symbolKind: "Function"
---
> **requiresProviderReload**(`metadata`, `previous`, `next`): `boolean`

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSettings.ts:4](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/Provider/ProviderSettings.ts#L4)

Compare effective values so writing an unchanged default never reloads a page.

## Parameters

### metadata

[`ProviderMetadata`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ProviderMetadata/)

### previous

[`ProviderSettings`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ProviderSettings/)

### next

[`ProviderSettings`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ProviderSettings/)

## Returns

`boolean`
