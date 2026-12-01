---
title: "useLogHistorySelection()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/LogViewer/Hooks/useLogHistorySelection.ts:31"
displayPath: "Renderer/View/LogViewer/Hooks/useLogHistorySelection"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/LogViewer/Hooks/useLogHistorySelection/functions/useLogHistorySelection.md"
symbolKind: "Function"
---
> **useLogHistorySelection**(`__namedParameters`): `object`

Defined in: [src/Renderer/View/LogViewer/Hooks/useLogHistorySelection.ts:31](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/LogViewer/Hooks/useLogHistorySelection.ts#L31)

Coordinates log history selection behavior for this View.

## Parameters

### \_\_namedParameters

[`LogHistorySelectionOptions`](/api/staging/3.0.0/app/Renderer/View/LogViewer/Hooks/useLogHistorySelection/InternalDeclarations/type-aliases/LogHistorySelectionOptions/)

## Returns

### changeRepository

> **changeRepository**: (`next`) => `void`

Switches repositories while invalidating all stale file reads.

#### Parameters

##### next

[`ApplicationLogRepository`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLogRepository/)

#### Returns

`void`

### openFileContextMenu

> **openFileContextMenu**: (`event`, `file`, `index`) => `void`

Opens the history context menu while preserving an existing selection.

#### Parameters

##### event

`MouseEvent`

##### file

[`ApplicationLogFileSummary`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogFileSummary/)

##### index

`number`

#### Returns

`void`

### selectFile

> **selectFile**: (`file`, `index`, `additive`, `range`) => `void`

Selects one log with platform-standard Ctrl/Command and Shift behavior.

#### Parameters

##### file

[`ApplicationLogFileSummary`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogFileSummary/)

##### index

`number`

##### additive

`boolean`

##### range

`boolean`

#### Returns

`void`
