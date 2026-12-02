---
title: "ExternalAppDistributionApi"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Trusted application UI bridge; all action URLs are resolved by Main."
displayPath: "Common/ExternalAppDistribution"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Common/ExternalAppDistribution/interfaces/ExternalAppDistributionApi.md"
symbolKind: "Interface"
---
Defined in: [src/Common/ExternalAppDistribution.ts:93](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/ExternalAppDistribution.ts#L93)

Trusted application UI bridge; all action URLs are resolved by Main.

## Methods

### act()

> **act**(`token`, `action`): `Promise`\<[`DistributionActionResult`](/api/staging/3.0.0/app/Common/ExternalAppDistribution/type-aliases/DistributionActionResult/)\>

Defined in: [src/Common/ExternalAppDistribution.ts:97](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/ExternalAppDistribution.ts#L97)

Executes an explicit user action for an immutable Main-owned preview.

#### Parameters

##### token

`string`

##### action

`"install"` \| `"download"` \| `"guide"` \| `"connection-guide"`

#### Returns

`Promise`\<[`DistributionActionResult`](/api/staging/3.0.0/app/Common/ExternalAppDistribution/type-aliases/DistributionActionResult/)\>

### preview()

> **preview**(`url`, `expectedId?`): `Promise`\<[`DistributionPreview`](/api/staging/3.0.0/app/Common/ExternalAppDistribution/interfaces/DistributionPreview/)\>

Defined in: [src/Common/ExternalAppDistribution.ts:95](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/ExternalAppDistribution.ts#L95)

Reads a public manifest and previews its matching target. Does not install or register.

#### Parameters

##### url

`string`

##### expectedId?

`string`

#### Returns

`Promise`\<[`DistributionPreview`](/api/staging/3.0.0/app/Common/ExternalAppDistribution/interfaces/DistributionPreview/)\>
