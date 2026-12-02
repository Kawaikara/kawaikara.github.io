---
title: "externalAppConnectionDirectory()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Resolves separate per-user rendezvous namespaces without creating directories."
displayPath: "Main/Functional/ExternalApps/ConnectionDirectories"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/ExternalApps/ConnectionDirectories/functions/externalAppConnectionDirectory.md"
symbolKind: "Function"
---
> **externalAppConnectionDirectory**(`testing?`): `string`

Defined in: [src/Main/Functional/ExternalApps/ConnectionDirectories.ts:12](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/ConnectionDirectories.ts#L12)

Resolves separate per-user rendezvous namespaces without creating directories.

## Parameters

### testing?

`boolean` = `false`

Selects development peers rather than the reserved installed-app namespace.

## Returns

`string`

Absolute discovery directory; durable grants stay in each app's data directory.

## Throws

If a Stable build attempts to select the test namespace.

## Remarks

The installed namespace is reserved for the shared-file protocol; returning
its path does not enable generic installed-app discovery or create a registration.
