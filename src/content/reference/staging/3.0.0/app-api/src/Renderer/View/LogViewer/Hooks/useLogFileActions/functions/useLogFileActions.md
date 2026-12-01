---
title: "useLogFileActions()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/LogViewer/Hooks/useLogFileActions.ts:30"
displayPath: "Renderer/View/LogViewer/Hooks/useLogFileActions"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/LogViewer/Hooks/useLogFileActions/functions/useLogFileActions.md"
symbolKind: "Function"
---
> **useLogFileActions**(`__namedParameters`): `object`

Defined in: [src/Renderer/View/LogViewer/Hooks/useLogFileActions.ts:30](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/LogViewer/Hooks/useLogFileActions.ts#L30)

Coordinates log file actions behavior for this View.

## Parameters

### \_\_namedParameters

[`LogFileActionsOptions`](/api/staging/3.0.0/app/Renderer/View/LogViewer/Hooks/useLogFileActions/InternalDeclarations/type-aliases/LogFileActionsOptions/)

## Returns

### beginImport

> **beginImport**: () => `Promise`\<`void`\>

Opens the native picker before showing the in-app naming dialog.

#### Returns

`Promise`\<`void`\>

### cancelImport

> **cancelImport**: () => `Promise`\<`void`\>

Cancels a staged import after explicit confirmation.

#### Returns

`Promise`\<`void`\>

### completeImport

> **completeImport**: (`alias`) => `Promise`\<`void`\>

Completes the staged import into its own external group.

#### Parameters

##### alias

`string`

#### Returns

`Promise`\<`void`\>

### confirmDelete

> **confirmDelete**: () => `Promise`\<`void`\>

Deletes the frozen selection after confirmation.

#### Returns

`Promise`\<`void`\>

### exportSelectedLogs

> **exportSelectedLogs**: () => `Promise`\<`void`\>

Exports the frozen file selection as one Kawai log archive.

#### Returns

`Promise`\<`void`\>
