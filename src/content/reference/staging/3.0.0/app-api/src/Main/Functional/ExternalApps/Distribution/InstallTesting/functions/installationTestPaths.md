---
title: "installationTestPaths()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Defined in: src/Main/Functional/ExternalApps/Distribution/InstallTesting.ts:18"
displayPath: "Main/Functional/ExternalApps/Distribution/InstallTesting"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Main/Functional/ExternalApps/Distribution/InstallTesting/functions/installationTestPaths.md"
symbolKind: "Function"
---
> **installationTestPaths**(`appId`): \{ `cache`: `string`; `downloads`: `string`; `installed`: `string`; \} \| `undefined`

Defined in: [src/Main/Functional/ExternalApps/Distribution/InstallTesting.ts:18](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/Functional/ExternalApps/Distribution/InstallTesting.ts#L18)

Paths belonging to a single explicit installation test, separate from grants and rendezvous records.

## Parameters

### appId

`string`

## Returns

### Type Literal

\{ `cache`: `string`; `downloads`: `string`; `installed`: `string`; \}

#### cache

> **cache**: `string`

Manifest and icon cache for this test.

#### downloads

> **downloads**: `string`

Verified artifacts and temporary extraction work.

#### installed

> **installed**: `string`

The only application location considered installed in this test.

`undefined`
