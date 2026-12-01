---
title: "useLogFilters()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/LogViewer/Hooks/useLogFilters.ts:23"
displayPath: "Renderer/View/LogViewer/Hooks/useLogFilters"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/LogViewer/Hooks/useLogFilters/functions/useLogFilters.md"
symbolKind: "Function"
---
> **useLogFilters**(`__namedParameters`): `object`

Defined in: [src/Renderer/View/LogViewer/Hooks/useLogFilters.ts:23](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/LogViewer/Hooks/useLogFilters.ts#L23)

Coordinates log filters behavior for this View.

## Parameters

### \_\_namedParameters

[`LogFiltersOptions`](/api/staging/3.0.0/app/Renderer/View/LogViewer/Hooks/useLogFilters/InternalDeclarations/type-aliases/LogFiltersOptions/)

## Returns

`object`

### levelOptions

> **levelOptions**: [`MultiSelectFilterOption`](/api/staging/3.0.0/app/Renderer/Component/MultiSelectFilter/interfaces/MultiSelectFilterOption/)[]

### selectedFiles

> **selectedFiles**: [`ApplicationLogFileSummary`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogFileSummary/)[]

### selectedLevels

> **selectedLevels**: `Set`\<`string`\>

### selectedReferences

> **selectedReferences**: [`ApplicationLogFileReference`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogFileReference/)[]

### selectedSources

> **selectedSources**: `Set`\<`string`\>

### sourceOptions

> **sourceOptions**: [`MultiSelectFilterOption`](/api/staging/3.0.0/app/Renderer/Component/MultiSelectFilter/interfaces/MultiSelectFilterOption/)[]

### visibleEntries

> **visibleEntries**: [`ApplicationLogEntry`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogEntry/)[]

### visibleGroups

> **visibleGroups**: [`ApplicationLogGroupSummary`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogGroupSummary/)[]
