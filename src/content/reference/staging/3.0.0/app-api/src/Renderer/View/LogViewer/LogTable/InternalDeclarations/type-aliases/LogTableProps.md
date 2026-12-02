---
title: "LogTableProps"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Inputs for the LogTable section."
displayPath: "Renderer/View/LogViewer/LogTable/InternalDeclarations"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Renderer/View/LogViewer/LogTable/InternalDeclarations/type-aliases/LogTableProps.md"
symbolKind: "Type Alias"
---
> **LogTableProps** = `Pick`\<`ReturnType`\<*typeof* [`useLogViewerState`](/api/staging/3.0.0/app/Renderer/View/LogViewer/Hooks/useLogViewerState/functions/useLogViewerState/)\>, `"document"` \| `"error"` \| `"loading"` \| `"scrollRef"` \| `"followLatestRef"` \| `"setTimestampMode"` \| `"logEntriesRef"` \| `"query"` \| `"timestampMode"`\> & `Pick`\<[`LogViewerProps`](/api/staging/3.0.0/app/Renderer/View/LogViewer/Types/interfaces/LogViewerProps/), `"messages"` \| `"locale"`\> & `Pick`\<`ReturnType`\<*typeof* [`useLogColumnResize`](/api/staging/3.0.0/app/Renderer/View/LogViewer/Hooks/useLogColumnResize/functions/useLogColumnResize/)\>, `"startColumnResize"`\> & `Pick`\<`ReturnType`\<*typeof* [`useLogFilters`](/api/staging/3.0.0/app/Renderer/View/LogViewer/Hooks/useLogFilters/functions/useLogFilters/)\>, `"visibleEntries"`\> & `object`

Defined in: [src/Renderer/View/LogViewer/LogTable.tsx:18](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/LogViewer/LogTable.tsx#L18)

Inputs for the LogTable section.

## Type Declaration

### tableStyle

> `readonly` **tableStyle**: `CSSProperties`

The tableStyle value for this section.
