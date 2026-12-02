---
title: "prepareDistributionArtifact()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Downloads a selected artifact, verifies its digest, and optionally opens its native installer. A native installer handoff is never reported as installation or connection success."
displayPath: "Main/Functional/ExternalApps/Distribution/Installer"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/ExternalApps/Distribution/Installer/functions/prepareDistributionArtifact.md"
symbolKind: "Function"
---
> **prepareDistributionArtifact**(`preview`, `install`, `labels`, `testOrigin?`): `Promise`\<[`DistributionActionResult`](/api/staging/3.0.0/app/Common/ExternalAppDistribution/type-aliases/DistributionActionResult/)\>

Defined in: [src/Main/Functional/ExternalApps/Distribution/Installer.ts:20](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/Distribution/Installer.ts#L20)

Downloads a selected artifact, verifies its digest, and optionally opens its native installer.
A native installer handoff is never reported as installation or connection success.

## Parameters

### preview

[`DistributionPreview`](/api/staging/3.0.0/app/Common/ExternalAppDistribution/interfaces/DistributionPreview/)

### install

`boolean`

### labels

### testOrigin?

`string`

## Returns

`Promise`\<[`DistributionActionResult`](/api/staging/3.0.0/app/Common/ExternalAppDistribution/type-aliases/DistributionActionResult/)\>
