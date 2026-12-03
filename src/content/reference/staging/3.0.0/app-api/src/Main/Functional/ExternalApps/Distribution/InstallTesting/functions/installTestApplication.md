---
title: "installTestApplication()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Copies a verified macOS test artifact into its isolated installation root."
displayPath: "Main/Functional/ExternalApps/Distribution/InstallTesting"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/ExternalApps/Distribution/InstallTesting/functions/installTestApplication.md"
symbolKind: "Function"
---
> **installTestApplication**(`appId`, `artifact`, `format`): `Promise`\<`void`\>

Defined in: [src/Main/Functional/ExternalApps/Distribution/InstallTesting.ts:80](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/Distribution/InstallTesting.ts#L80)

Copies a verified macOS test artifact into its isolated installation root.

## Parameters

### appId

`string`

Trusted adapter identity, not an arbitrary remote installer command.

### artifact

`string`

Already hash-verified artifact inside this product's test downloads directory.

### format

[`DistributionFormat`](/api/staging/3.0.0/app/Common/ExternalAppDistribution/type-aliases/DistributionFormat/)

Supported container; native system installers are deliberately rejected.

## Returns

`Promise`\<`void`\>

Only after the copied application identity has been validated.

## Remarks

No protocol registration, quarantine removal, or installed production app replacement occurs.
