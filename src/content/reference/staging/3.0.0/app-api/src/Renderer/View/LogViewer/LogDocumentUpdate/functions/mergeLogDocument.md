---
title: "mergeLogDocument()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Preserves unchanged row identities so polling does not repaint the entire table."
displayPath: "Renderer/View/LogViewer/LogDocumentUpdate"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Renderer/View/LogViewer/LogDocumentUpdate/functions/mergeLogDocument.md"
symbolKind: "Function"
---
> **mergeLogDocument**(`previous`, `next`): [`ApplicationLogDocument`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogDocument/)

Defined in: [src/Renderer/View/LogViewer/LogDocumentUpdate.ts:7](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/LogViewer/LogDocumentUpdate.ts#L7)

Preserves unchanged row identities so polling does not repaint the entire table.

## Parameters

### previous

[`ApplicationLogDocument`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogDocument/) \| `undefined`

### next

[`ApplicationLogDocument`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogDocument/)

## Returns

[`ApplicationLogDocument`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogDocument/)
