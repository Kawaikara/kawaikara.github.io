---
title: "UpdateActions()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Updates the actions."
displayPath: "Renderer/View/Update/UpdateActions"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Renderer/View/Update/UpdateActions/functions/UpdateActions.md"
symbolKind: "Function"
---
> **UpdateActions**(`__namedParameters`): `Element` \| `null`

Defined in: [src/Renderer/View/Update/UpdateActions.tsx:6](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Update/UpdateActions.tsx#L6)

Updates the actions.

## Parameters

### \_\_namedParameters

#### labels

\{ \}

The labels value.

#### onDismiss

() => `void`

Callback used to handle on dismiss.

#### onDownload

() => `void` \| `Promise`\<`void`\>

Callback used to handle on download.

#### onInstall

() => `void` \| `Promise`\<`void`\>

Callback used to handle on install.

#### onRetry

() => `void` \| `Promise`\<`void`\>

Callback used to handle on retry.

#### state

[`ApplicationUpdatePanelState`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationUpdatePanelState/)

The state value.

## Returns

`Element` \| `null`
