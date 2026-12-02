---
title: "isCredentialFreeLoopbackHttpUrl()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Matches explicit IPv4 loopback HTTP endpoints without URL credentials. Paths, ports, query parameters and fragments remain the caller's policy."
displayPath: "Common/UrlValidation"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Common/UrlValidation/functions/isCredentialFreeLoopbackHttpUrl.md"
symbolKind: "Function"
---
> **isCredentialFreeLoopbackHttpUrl**(`url`): `boolean`

Defined in: [src/Common/UrlValidation.ts:4](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/UrlValidation.ts#L4)

Matches explicit IPv4 loopback HTTP endpoints without URL credentials.
Paths, ports, query parameters and fragments remain the caller's policy.

## Parameters

### url

`URL`

## Returns

`boolean`
