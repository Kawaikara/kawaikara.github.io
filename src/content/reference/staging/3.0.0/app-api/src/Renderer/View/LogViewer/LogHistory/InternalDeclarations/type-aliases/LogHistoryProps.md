---
title: "LogHistoryProps"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/LogViewer/LogHistory.tsx:21"
displayPath: "Renderer/View/LogViewer/LogHistory/InternalDeclarations"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/LogViewer/LogHistory/InternalDeclarations/type-aliases/LogHistoryProps.md"
symbolKind: "Type Alias"
---
> **LogHistoryProps** = `Pick`\<`ReturnType`\<*typeof* [`useLogViewerState`](/api/staging/3.0.0/app/Renderer/View/LogViewer/Hooks/useLogViewerState/functions/useLogViewerState/)\>, `"selectedFileNames"` \| `"activeFile"` \| `"fileListRef"` \| `"repository"` \| `"groupQuery"` \| `"setGroupQuery"` \| `"notice"` \| `"files"` \| `"loading"` \| `"selectedGroupId"` \| `"setSelectedGroupId"`\> & `Pick`\<`ReturnType`\<*typeof* [`useLogHistorySelection`](/api/staging/3.0.0/app/Renderer/View/LogViewer/Hooks/useLogHistorySelection/functions/useLogHistorySelection/)\>, `"selectFile"` \| `"openFileContextMenu"` \| `"changeRepository"`\> & `Pick`\<[`LogViewerProps`](/api/staging/3.0.0/app/Renderer/View/LogViewer/Types/interfaces/LogViewerProps/), `"messages"` \| `"locale"`\> & `Pick`\<`ReturnType`\<*typeof* [`useLogFileActions`](/api/staging/3.0.0/app/Renderer/View/LogViewer/Hooks/useLogFileActions/functions/useLogFileActions/)\>, `"beginImport"`\> & `Pick`\<`ReturnType`\<*typeof* [`useLogFilters`](/api/staging/3.0.0/app/Renderer/View/LogViewer/Hooks/useLogFilters/functions/useLogFilters/)\>, `"visibleGroups"`\>

Defined in: [src/Renderer/View/LogViewer/LogHistory.tsx:21](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/LogViewer/LogHistory.tsx#L21)

Inputs for the LogHistory section.
