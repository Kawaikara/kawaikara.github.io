---
title: "localDistributionTest()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Reads a deliberate local test override without changing normal public-resource policy."
displayPath: "Main/Functional/ExternalApps/Distribution/LocalTesting"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/ExternalApps/Distribution/LocalTesting/functions/localDistributionTest.md"
symbolKind: "Function"
---
> **localDistributionTest**(`value?`): [`LocalDistributionTest`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/Distribution/LocalTesting/interfaces/LocalDistributionTest/) \| `undefined`

Defined in: [src/Main/Functional/ExternalApps/Distribution/LocalTesting.ts:20](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/Distribution/LocalTesting.ts#L20)

Reads a deliberate local test override without changing normal public-resource policy.

## Parameters

### value?

`string`

Startup environment value: app.id=http://127.0.0.1:PORT/manifest.json.

## Returns

[`LocalDistributionTest`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/Distribution/LocalTesting/interfaces/LocalDistributionTest/) \| `undefined`

Validated single-product override, or undefined when not configured.

## Throws

Invalid identities, credentials, non-loopback hosts or privileged/absent ports.

## Remarks

Works for packaged and development hosts; adapter mode and permissions remain independent.
