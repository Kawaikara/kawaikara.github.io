---
title: "readPublicResource()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Defined in: src/Main/Functional/ExternalApps/Distribution/PublicResource.ts:117"
displayPath: "Main/Functional/ExternalApps/Distribution/PublicResource"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Main/Functional/ExternalApps/Distribution/PublicResource/functions/readPublicResource.md"
symbolKind: "Function"
---
> **readPublicResource**(`url`, `maxBytes`, `testOrigin?`): `Promise`\<`Buffer`\<`ArrayBufferLike`\>\>

Defined in: [src/Main/Functional/ExternalApps/Distribution/PublicResource.ts:117](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/Functional/ExternalApps/Distribution/PublicResource.ts#L117)

Downloads a bounded metadata/image buffer; large installer bytes use a separate streaming path.

## Parameters

### url

`string`

### maxBytes

`number`

### testOrigin?

`string`

## Returns

`Promise`\<`Buffer`\<`ArrayBufferLike`\>\>
