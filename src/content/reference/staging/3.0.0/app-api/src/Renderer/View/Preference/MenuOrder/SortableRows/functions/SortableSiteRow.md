---
title: "SortableSiteRow()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Performs the sortable site row operation."
displayPath: "Renderer/View/Preference/MenuOrder/SortableRows"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Renderer/View/Preference/MenuOrder/SortableRows/functions/SortableSiteRow.md"
symbolKind: "Function"
---
> **SortableSiteRow**(`__namedParameters`): `Element`

Defined in: [src/Renderer/View/Preference/MenuOrder/SortableRows.tsx:65](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Preference/MenuOrder/SortableRows.tsx#L65)

Performs the sortable site row operation.

## Parameters

### \_\_namedParameters

#### index

`number`

The index value.

#### length

`number`

The length value.

#### messages

[`AppMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/AppMessages/)

The messages value.

#### onMove

(`direction`) => `void`

Callback used to handle on move.

#### site

[`SiteMenuItem`](/api/staging/3.0.0/app/Common/IPC/interfaces/SiteMenuItem/)

The site value.

## Returns

`Element`
