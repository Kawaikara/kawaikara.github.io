---
title: "useLogViewerState()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/LogViewer/Hooks/useLogViewerState.ts:17"
displayPath: "Renderer/View/LogViewer/Hooks/useLogViewerState"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/LogViewer/Hooks/useLogViewerState/functions/useLogViewerState.md"
symbolKind: "Function"
---
> **useLogViewerState**(): `object`

Defined in: [src/Renderer/View/LogViewer/Hooks/useLogViewerState.ts:17](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/LogViewer/Hooks/useLogViewerState.ts#L17)

Coordinates log viewer state behavior for this View.

## Returns

`object`

### activeFile

> **activeFile**: [`ApplicationLogFileSummary`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogFileSummary/) \| `undefined`

### activeFileIsCurrent

> **activeFileIsCurrent**: `boolean`

### columnWidths

> **columnWidths**: [`LogColumnWidths`](/api/staging/3.0.0/app/Renderer/View/LogViewer/Types/interfaces/LogColumnWidths/)

### contextMenu

> **contextMenu**: [`LogContextMenuState`](/api/staging/3.0.0/app/Renderer/View/LogViewer/Types/interfaces/LogContextMenuState/) \| `undefined`

### deleteReferences

> **deleteReferences**: readonly [`ApplicationLogFileReference`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogFileReference/)[] \| `undefined`

### deleting

> **deleting**: `boolean`

### document

> **document**: [`ApplicationLogDocument`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogDocument/) \| `undefined`

### error

> **error**: `string` \| `undefined`

### excludedLevels

> **excludedLevels**: `Set`\<`string`\>

### excludedSources

> **excludedSources**: `Set`\<`string`\>

### fileListRef

> **fileListRef**: `RefObject`\<`HTMLDivElement` \| `null`\>

### files

> **files**: [`ApplicationLogFileSummary`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogFileSummary/)[]

### followLatestRef

> **followLatestRef**: `RefObject`\<`boolean`\>

### groupQuery

> **groupQuery**: `string`

### groups

> **groups**: [`ApplicationLogGroupSummary`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogGroupSummary/)[]

### groupSequenceRef

> **groupSequenceRef**: `RefObject`\<`number`\>

### importing

> **importing**: `boolean`

### importSelection

> **importSelection**: \{ `inputCount`: `number`; `status`: `"ready"`; `suggestedAlias?`: `string`; `token`: `string`; \} \| `undefined`

#### Union Members

##### Type Literal

\{ `inputCount`: `number`; `status`: `"ready"`; `suggestedAlias?`: `string`; `token`: `string`; \}

##### inputCount

> `readonly` **inputCount**: `number`

The number of selected input files.

##### status

> `readonly` **status**: `"ready"`

The status value.

##### suggestedAlias?

> `readonly` `optional` **suggestedAlias?**: `string`

The suggested alias recovered from an archive, when available.

##### token

> `readonly` **token**: `string`

The opaque pending import token value.

`undefined`

### importSelectionRef

> **importSelectionRef**: `RefObject`\<\{ `inputCount`: `number`; `status`: `"ready"`; `suggestedAlias?`: `string`; `token`: `string`; \} \| `undefined`\>

### listSequenceRef

> **listSequenceRef**: `RefObject`\<`number`\>

### loading

> **loading**: `boolean`

### logEntriesRef

> **logEntriesRef**: `RefObject`\<`HTMLDivElement` \| `null`\>

### notice

> **notice**: `string` \| `undefined`

### query

> **query**: `string`

### readSequenceRef

> **readSequenceRef**: `RefObject`\<`number`\>

### repository

> **repository**: [`ApplicationLogRepository`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLogRepository/)

### resizeCleanupRef

> **resizeCleanupRef**: `RefObject`\<(() => `void`) \| `undefined`\>

### scrollRef

> **scrollRef**: `RefObject`\<`HTMLDivElement` \| `null`\>

### selectedFileNames

> **selectedFileNames**: `Set`\<`string`\>

### selectedGroupId

> **selectedGroupId**: `string` \| `undefined`

### selectionAnchorRef

> **selectionAnchorRef**: `RefObject`\<`number` \| `undefined`\>

### setActiveFile

> **setActiveFile**: `Dispatch`\<`SetStateAction`\<[`ApplicationLogFileSummary`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogFileSummary/) \| `undefined`\>\>

### setColumnWidths

> **setColumnWidths**: `Dispatch`\<`SetStateAction`\<[`LogColumnWidths`](/api/staging/3.0.0/app/Renderer/View/LogViewer/Types/interfaces/LogColumnWidths/)\>\>

### setContextMenu

> **setContextMenu**: `Dispatch`\<`SetStateAction`\<[`LogContextMenuState`](/api/staging/3.0.0/app/Renderer/View/LogViewer/Types/interfaces/LogContextMenuState/) \| `undefined`\>\>

### setDeleteReferences

> **setDeleteReferences**: `Dispatch`\<`SetStateAction`\<readonly [`ApplicationLogFileReference`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogFileReference/)[] \| `undefined`\>\>

### setDeleting

> **setDeleting**: `Dispatch`\<`SetStateAction`\<`boolean`\>\>

### setDocument

> **setDocument**: `Dispatch`\<`SetStateAction`\<[`ApplicationLogDocument`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogDocument/) \| `undefined`\>\>

### setError

> **setError**: `Dispatch`\<`SetStateAction`\<`string` \| `undefined`\>\>

### setExcludedLevels

> **setExcludedLevels**: `Dispatch`\<`SetStateAction`\<`Set`\<`string`\>\>\>

### setExcludedSources

> **setExcludedSources**: `Dispatch`\<`SetStateAction`\<`Set`\<`string`\>\>\>

### setFiles

> **setFiles**: `Dispatch`\<`SetStateAction`\<[`ApplicationLogFileSummary`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogFileSummary/)[]\>\>

### setGroupQuery

> **setGroupQuery**: `Dispatch`\<`SetStateAction`\<`string`\>\>

### setGroups

> **setGroups**: `Dispatch`\<`SetStateAction`\<[`ApplicationLogGroupSummary`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogGroupSummary/)[]\>\>

### setImporting

> **setImporting**: `Dispatch`\<`SetStateAction`\<`boolean`\>\>

### setImportSelection

> **setImportSelection**: `Dispatch`\<`SetStateAction`\<\{ `inputCount`: `number`; `status`: `"ready"`; `suggestedAlias?`: `string`; `token`: `string`; \} \| `undefined`\>\>

### setLoading

> **setLoading**: `Dispatch`\<`SetStateAction`\<`boolean`\>\>

### setNotice

> **setNotice**: `Dispatch`\<`SetStateAction`\<`string` \| `undefined`\>\>

### setQuery

> **setQuery**: `Dispatch`\<`SetStateAction`\<`string`\>\>

### setRepository

> **setRepository**: `Dispatch`\<`SetStateAction`\<[`ApplicationLogRepository`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLogRepository/)\>\>

### setSelectedFileNames

> **setSelectedFileNames**: `Dispatch`\<`SetStateAction`\<`Set`\<`string`\>\>\>

### setSelectedGroupId

> **setSelectedGroupId**: `Dispatch`\<`SetStateAction`\<`string` \| `undefined`\>\>

### setTimestampMode

> **setTimestampMode**: `Dispatch`\<`SetStateAction`\<[`LogTimestampMode`](/api/staging/3.0.0/app/Renderer/View/LogViewer/Types/type-aliases/LogTimestampMode/)\>\>

### timestampMode

> **timestampMode**: [`LogTimestampMode`](/api/staging/3.0.0/app/Renderer/View/LogViewer/Types/type-aliases/LogTimestampMode/)
