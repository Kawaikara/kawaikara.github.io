---
title: "ExternalAppSetupPanel()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Centered requirement dialog shared independently of any adapter or installer."
displayPath: "Renderer/View/ExternalApps/ExternalAppSetupPanel"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Renderer/View/ExternalApps/ExternalAppSetupPanel/functions/ExternalAppSetupPanel.md"
symbolKind: "Function"
---
> **ExternalAppSetupPanel**(`__namedParameters`): `Element`

Defined in: [src/Renderer/View/ExternalApps/ExternalAppSetupPanel.tsx:15](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/ExternalApps/ExternalAppSetupPanel.tsx#L15)

Centered requirement dialog shared independently of any adapter or installer.

## Parameters

### \_\_namedParameters

#### app

[`ExternalAppPresentation`](/api/staging/3.0.0/app/Renderer/View/ExternalApps/ExternalAppSetupPanel/interfaces/ExternalAppPresentation/)

Display identity only; not proof of publisher trust or registration.

#### children

`ReactNode`

Adapter-specific guidance and explicitly initiated actions.

#### closeLabel

`string`

Accessible label for the large close control.

#### onClose?

() => `void`

Dismisses only this overlay, without navigating the Provider.

#### status

`string`

Status measured by the local adapter, already localized.

## Returns

`Element`
