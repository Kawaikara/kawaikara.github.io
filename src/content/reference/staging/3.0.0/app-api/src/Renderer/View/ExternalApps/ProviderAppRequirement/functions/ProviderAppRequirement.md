---
title: "ProviderAppRequirement()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Presents a Provider-declared third-party dependency without inventing an adapter or installation status."
displayPath: "Renderer/View/ExternalApps/ProviderAppRequirement"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Renderer/View/ExternalApps/ProviderAppRequirement/functions/ProviderAppRequirement.md"
symbolKind: "Function"
---
> **ProviderAppRequirement**(`__namedParameters`): `Element`

Defined in: [src/Renderer/View/ExternalApps/ProviderAppRequirement.tsx:10](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/ExternalApps/ProviderAppRequirement.tsx#L10)

Presents a Provider-declared third-party dependency without inventing an adapter or installation status.

## Parameters

### \_\_namedParameters

#### labels

\{ \}

Localized distribution presentation.

#### onClose

() => `void`

Dismisses the requirement and preserves the underlying Provider.

#### request

[`ExternalAppSetupRequest`](/api/staging/3.0.0/app/Common/ExternalAppResources/interfaces/ExternalAppSetupRequest/)

Main-resolved identity, manifest and original Provider source.

## Returns

`Element`
