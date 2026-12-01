---
title: "useLogRepository()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/LogViewer/Hooks/useLogRepository.ts:33"
displayPath: "Renderer/View/LogViewer/Hooks/useLogRepository"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/LogViewer/Hooks/useLogRepository/functions/useLogRepository.md"
symbolKind: "Function"
---
> **useLogRepository**(`__namedParameters`): `object`

Defined in: [src/Renderer/View/LogViewer/Hooks/useLogRepository.ts:33](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/LogViewer/Hooks/useLogRepository.ts#L33)

Coordinates log repository behavior for this View.

## Parameters

### \_\_namedParameters

[`LogRepositoryOptions`](/api/staging/3.0.0/app/Renderer/View/LogViewer/Hooks/useLogRepository/InternalDeclarations/type-aliases/LogRepositoryOptions/)

## Returns

### refreshDocument

> **refreshDocument**: () => `Promise`\<`void`\>

#### Returns

`Promise`\<`void`\>

### refreshFiles

> **refreshFiles**: () => `Promise`\<`void`\>

Refreshes the selected repository or group file history.

#### Returns

`Promise`\<`void`\>

### refreshGroups

> **refreshGroups**: () => `Promise`\<`void`\>

Refreshes the external group history.

#### Returns

`Promise`\<`void`\>
