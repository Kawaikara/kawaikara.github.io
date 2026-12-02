---
title: "findTestApplication()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Finds only the validated test copy; never queries Spotlight, protocols or the regular Applications directories."
displayPath: "Main/Functional/ExternalApps/Distribution/InstallTesting"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/ExternalApps/Distribution/InstallTesting/functions/findTestApplication.md"
symbolKind: "Function"
---
> **findTestApplication**(`appId`): `Promise`\<[`InstalledExternalApplication`](/api/staging/3.0.0/app/Main/Platform/ExternalApplication/interfaces/InstalledExternalApplication/) \| `null`\>

Defined in: [src/Main/Functional/ExternalApps/Distribution/InstallTesting.ts:49](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/Distribution/InstallTesting.ts#L49)

Finds only the validated test copy; never queries Spotlight, protocols or the regular Applications directories.

## Parameters

### appId

`string`

## Returns

`Promise`\<[`InstalledExternalApplication`](/api/staging/3.0.0/app/Main/Platform/ExternalApplication/interfaces/InstalledExternalApplication/) \| `null`\>
