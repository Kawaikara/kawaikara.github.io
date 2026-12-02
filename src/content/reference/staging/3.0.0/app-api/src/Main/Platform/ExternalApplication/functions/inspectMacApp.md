---
title: "inspectMacApp()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Inspects a macOS bundle against its expected application identity."
displayPath: "Main/Platform/ExternalApplication"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Platform/ExternalApplication/functions/inspectMacApp.md"
symbolKind: "Function"
---
> **inspectMacApp**(`appPath`, `appId`): `Promise`\<[`InstalledExternalApplication`](/api/staging/3.0.0/app/Main/Platform/ExternalApplication/interfaces/InstalledExternalApplication/) \| `null`\>

Defined in: [src/Main/Platform/ExternalApplication.ts:23](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Platform/ExternalApplication.ts#L23)

Inspects a macOS bundle against its expected application identity.

## Parameters

### appPath

`string`

Candidate bundle path from native discovery or isolated installation.

### appId

`string`

Expected CFBundleIdentifier from the registered integration.

## Returns

`Promise`\<[`InstalledExternalApplication`](/api/staging/3.0.0/app/Main/Platform/ExternalApplication/interfaces/InstalledExternalApplication/) \| `null`\>

Validated metadata or null when absent, malformed or another application.
