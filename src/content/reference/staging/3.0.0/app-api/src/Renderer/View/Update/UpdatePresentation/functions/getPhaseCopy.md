---
title: "getPhaseCopy()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Update/UpdatePresentation.ts:18"
displayPath: "Renderer/View/Update/UpdatePresentation"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Update/UpdatePresentation/functions/getPhaseCopy.md"
symbolKind: "Function"
---
> **getPhaseCopy**(`state`, `labels`): \{ `description`: `string`; `title`: `string`; \} \| \{ `description`: `undefined`; `title`: `string`; \}

Defined in: [src/Renderer/View/Update/UpdatePresentation.ts:18](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Update/UpdatePresentation.ts#L18)

Returns the phase copy.

## Parameters

### state

[`ApplicationUpdatePanelState`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdatePanelState/)

### labels

## Returns

### Type Literal

\{ `description`: `string`; `title`: `string`; \}

#### description

> **description**: `string` = `labels.preparingDescription`

The verification description.

#### title

> **title**: `string` = `labels.preparingTitle`

The verification title.

### Type Literal

\{ `description`: `undefined`; `title`: `string`; \}
