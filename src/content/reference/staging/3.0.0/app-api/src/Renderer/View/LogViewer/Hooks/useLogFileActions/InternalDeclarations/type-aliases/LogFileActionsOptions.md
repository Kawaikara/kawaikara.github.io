---
title: "LogFileActionsOptions"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/LogViewer/Hooks/useLogFileActions.ts:8"
displayPath: "Renderer/View/LogViewer/Hooks/useLogFileActions/InternalDeclarations"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/LogViewer/Hooks/useLogFileActions/InternalDeclarations/type-aliases/LogFileActionsOptions.md"
symbolKind: "Type Alias"
---
> **LogFileActionsOptions** = `Pick`\<`ReturnType`\<*typeof* [`useLogViewerState`](/api/staging/3.0.0/app/Renderer/View/LogViewer/Hooks/useLogViewerState/functions/useLogViewerState/)\>, `"setError"` \| `"importSelectionRef"` \| `"setImportSelection"` \| `"importSelection"` \| `"setImporting"` \| `"setNotice"` \| `"setRepository"` \| `"setSelectedGroupId"` \| `"deleteReferences"` \| `"setDeleting"` \| `"setDeleteReferences"`\> & `Pick`\<[`LogViewerProps`](/api/staging/3.0.0/app/Renderer/View/LogViewer/Types/interfaces/LogViewerProps/), `"messages"`\> & `Pick`\<`ReturnType`\<*typeof* [`useLogRepository`](/api/staging/3.0.0/app/Renderer/View/LogViewer/Hooks/useLogRepository/functions/useLogRepository/)\>, `"refreshGroups"` \| `"refreshFiles"`\> & `Pick`\<`ReturnType`\<*typeof* [`useLogFilters`](/api/staging/3.0.0/app/Renderer/View/LogViewer/Hooks/useLogFilters/functions/useLogFilters/)\>, `"selectedReferences"`\>

Defined in: [src/Renderer/View/LogViewer/Hooks/useLogFileActions.ts:8](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/LogViewer/Hooks/useLogFileActions.ts#L8)

Inputs used by useLogFileActions.
