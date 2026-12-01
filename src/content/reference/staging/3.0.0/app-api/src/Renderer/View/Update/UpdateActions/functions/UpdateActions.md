---
title: "UpdateActions()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Update/UpdateActions.tsx:6"
displayPath: "Renderer/View/Update/UpdateActions"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Update/UpdateActions/functions/UpdateActions.md"
symbolKind: "Function"
---
> **UpdateActions**(`__namedParameters`): `Element` \| `null`

Defined in: [src/Renderer/View/Update/UpdateActions.tsx:6](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Update/UpdateActions.tsx#L6)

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
