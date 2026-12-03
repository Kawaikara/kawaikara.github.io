---
title: "findExternalApplication()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Rechecks OS registration using only the Provider-supplied product identity and scheme."
displayPath: "Main/Platform/ExternalApplication"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Platform/ExternalApplication/functions/findExternalApplication.md"
symbolKind: "Function"
---
> **findExternalApplication**(`appId`, `protocol`): `Promise`\<[`InstalledExternalApplication`](/api/staging/3.0.0/app/Main/Platform/ExternalApplication/interfaces/InstalledExternalApplication/) \| `undefined`\>

Defined in: [src/Main/Platform/ExternalApplication.ts:56](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Platform/ExternalApplication.ts#L56)

Rechecks OS registration using only the Provider-supplied product identity and scheme.

## Parameters

### appId

`string`

Validated application ID, also the expected macOS bundle identity.

### protocol

`string`

Validated custom URL scheme owned by the integration.

## Returns

`Promise`\<[`InstalledExternalApplication`](/api/staging/3.0.0/app/Main/Platform/ExternalApplication/interfaces/InstalledExternalApplication/) \| `undefined`\>

Installed metadata or undefined; isolated tests never fall back to real apps.
