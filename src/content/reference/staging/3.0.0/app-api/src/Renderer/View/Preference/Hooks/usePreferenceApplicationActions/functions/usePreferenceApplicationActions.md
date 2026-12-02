---
title: "usePreferenceApplicationActions()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Coordinates preference application actions behavior for this View."
displayPath: "Renderer/View/Preference/Hooks/usePreferenceApplicationActions"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Renderer/View/Preference/Hooks/usePreferenceApplicationActions/functions/usePreferenceApplicationActions.md"
symbolKind: "Function"
---
> **usePreferenceApplicationActions**(`__namedParameters`): `object`

Defined in: [src/Renderer/View/Preference/Hooks/usePreferenceApplicationActions.ts:12](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Preference/Hooks/usePreferenceApplicationActions.ts#L12)

Coordinates preference application actions behavior for this View.

## Parameters

### \_\_namedParameters

[`PreferenceApplicationActionsOptions`](/api/staging/3.0.0/app/Renderer/View/Preference/Hooks/usePreferenceApplicationActions/InternalDeclarations/type-aliases/PreferenceApplicationActionsOptions/)

## Returns

### openDevTools

> **openDevTools**: (`mode`) => `Promise`\<`void`\>

Opens the dev tools.

#### Parameters

##### mode

[`DevToolsMode`](/api/staging/3.0.0/app/Common/IPC/type-aliases/DevToolsMode/)

#### Returns

`Promise`\<`void`\>

### openLogDirectory

> **openLogDirectory**: () => `Promise`\<`void`\>

Opens the log directory.

#### Returns

`Promise`\<`void`\>
