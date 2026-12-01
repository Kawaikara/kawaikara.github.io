---
title: "LogViewerKeyboardOptions"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/LogViewer/Hooks/useLogViewerKeyboard.ts:9"
displayPath: "Renderer/View/LogViewer/Hooks/useLogViewerKeyboard/InternalDeclarations"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/LogViewer/Hooks/useLogViewerKeyboard/InternalDeclarations/type-aliases/LogViewerKeyboardOptions.md"
symbolKind: "Type Alias"
---
> **LogViewerKeyboardOptions** = `Pick`\<`ReturnType`\<*typeof* [`useLogViewerState`](/api/staging/3.0.0/app/Renderer/View/LogViewer/Hooks/useLogViewerState/functions/useLogViewerState/)\>, `"contextMenu"` \| `"setContextMenu"` \| `"deleteReferences"` \| `"deleting"` \| `"setDeleteReferences"` \| `"importSelection"` \| `"fileListRef"` \| `"setSelectedFileNames"` \| `"files"` \| `"logEntriesRef"` \| `"timestampMode"`\> & `Pick`\<[`LogViewerProps`](/api/staging/3.0.0/app/Renderer/View/LogViewer/Types/interfaces/LogViewerProps/), `"onClose"`\> & `object`

Defined in: [src/Renderer/View/LogViewer/Hooks/useLogViewerKeyboard.ts:9](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/LogViewer/Hooks/useLogViewerKeyboard.ts#L9)

Inputs used by useLogViewerKeyboard.

## Type Declaration

### visibleEntries

> `readonly` **visibleEntries**: readonly [`ApplicationLogEntry`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogEntry/)[]

All filtered rows, including those not mounted by the virtualizer.
