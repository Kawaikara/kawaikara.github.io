---
title: "DistributionControls()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "OS-selected actions shared by manual manifest previews and Provider requirement cards."
displayPath: "Renderer/View/ExternalApps/DistributionControls"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Renderer/View/ExternalApps/DistributionControls/functions/DistributionControls.md"
symbolKind: "Function"
---
> **DistributionControls**(`__namedParameters`): `Element`

Defined in: [src/Renderer/View/ExternalApps/DistributionControls.tsx:16](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/ExternalApps/DistributionControls.tsx#L16)

OS-selected actions shared by manual manifest previews and Provider requirement cards.

## Parameters

### \_\_namedParameters

#### api

[`ExternalAppDistributionApi`](/api/staging/3.0.0/app/Common/ExternalAppDistribution/interfaces/ExternalAppDistributionApi/)

Trusted application preload, never a Provider API.

#### labels

\{ \}

App locale strings.

#### onChanged?

() => `void`

Refreshes local installation state after a completed native handoff.

#### preview

[`DistributionPreview`](/api/staging/3.0.0/app/Common/ExternalAppDistribution/interfaces/DistributionPreview/)

Immutable Main-selected target and source.

## Returns

`Element`
