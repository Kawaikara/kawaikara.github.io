---
title: "useDevelopmentActions()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Preference/Hooks/useDevelopmentActions.ts:21"
displayPath: "Renderer/View/Preference/Hooks/useDevelopmentActions"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Preference/Hooks/useDevelopmentActions/functions/useDevelopmentActions.md"
symbolKind: "Function"
---
> **useDevelopmentActions**(`__namedParameters`): `object`

Defined in: [src/Renderer/View/Preference/Hooks/useDevelopmentActions.ts:21](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Preference/Hooks/useDevelopmentActions.ts#L21)

Coordinates development actions behavior for this View.

## Parameters

### \_\_namedParameters

[`DevelopmentActionsOptions`](/api/staging/3.0.0/app/Renderer/View/Preference/Hooks/useDevelopmentActions/InternalDeclarations/type-aliases/DevelopmentActionsOptions/)

## Returns

### attachDevelopmentProject

> **attachDevelopmentProject**: () => `Promise`\<`void`\>

Attaches the development project.

#### Returns

`Promise`\<`void`\>

### copyVsCodeConfiguration

> **copyVsCodeConfiguration**: () => `Promise`\<`void`\>

Copies the vs code configuration.

#### Returns

`Promise`\<`void`\>

### detachDevelopmentProject

> **detachDevelopmentProject**: (`projectId`) => `Promise`\<`void`\>

Detaches the development project.

#### Parameters

##### projectId

`string`

#### Returns

`Promise`\<`void`\>

### rebuildDevelopmentProject

> **rebuildDevelopmentProject**: (`projectId`) => `Promise`\<`void`\>

Performs the rebuild development project operation.

#### Parameters

##### projectId

`string`

#### Returns

`Promise`\<`void`\>

### setDevelopmentHotReload

> **setDevelopmentHotReload**: (`projectId`, `enabled`) => `Promise`\<`void`\>

Sets the development hot reload.

#### Parameters

##### projectId

`string`

##### enabled

`boolean`

#### Returns

`Promise`\<`void`\>
