---
title: "useDevelopmentExternalApps()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Selects the companion transport at process startup; never falls back between permission stores."
displayPath: "Main/Functional/ExternalApps/ConnectionMode"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/ExternalApps/ConnectionMode/functions/useDevelopmentExternalApps.md"
symbolKind: "Function"
---
> **useDevelopmentExternalApps**(`packaged`, `requested?`): `boolean`

Defined in: [src/Main/Functional/ExternalApps/ConnectionMode.ts:8](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/ConnectionMode.ts#L8)

Selects the companion transport at process startup; never falls back between permission stores.

## Parameters

### packaged

`boolean`

Whether the Kawaikara host is packaged. Packaged hosts always use installed apps.

### requested?

`string`

Explicit local testing override: installed or development.

## Returns

`boolean`

Whether authenticated development discovery/transport should run.

## Throws

Unknown overrides and attempts to enable development discovery in packaged hosts.
