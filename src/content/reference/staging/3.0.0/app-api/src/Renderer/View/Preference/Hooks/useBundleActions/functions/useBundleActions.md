---
title: "useBundleActions()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Preference/Hooks/useBundleActions.ts:18"
displayPath: "Renderer/View/Preference/Hooks/useBundleActions"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Preference/Hooks/useBundleActions/functions/useBundleActions.md"
symbolKind: "Function"
---
> **useBundleActions**(`__namedParameters`): `object`

Defined in: [src/Renderer/View/Preference/Hooks/useBundleActions.ts:18](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Preference/Hooks/useBundleActions.ts#L18)

Coordinates bundle actions behavior for this View.

## Parameters

### \_\_namedParameters

[`BundleActionsOptions`](/api/staging/3.0.0/app/Renderer/View/Preference/Hooks/useBundleActions/InternalDeclarations/type-aliases/BundleActionsOptions/)

## Returns

### installBundle

> **installBundle**: () => `Promise`\<`void`\>

Installs the bundle.

#### Returns

`Promise`\<`void`\>

### refreshBundleState

> **refreshBundleState**: () => `Promise`\<`void`\>

Performs the refresh bundle state operation.

#### Returns

`Promise`\<`void`\>

### removeBundle

> **removeBundle**: (`bundle`) => `Promise`\<`void`\>

Removes the bundle.

#### Parameters

##### bundle

[`BundleInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BundleInfo/)

#### Returns

`Promise`\<`void`\>

### updateBundle

> **updateBundle**: (`bundle`) => `Promise`\<`void`\>

Updates the bundle.

#### Parameters

##### bundle

[`BundleInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BundleInfo/)

#### Returns

`Promise`\<`void`\>
