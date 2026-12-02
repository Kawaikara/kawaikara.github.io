---
title: "parseDistribution()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Parses a data-only manifest and resolves relative URLs against the original document URL."
displayPath: "Main/Functional/ExternalApps/Distribution/Descriptor"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/ExternalApps/Distribution/Descriptor/functions/parseDistribution.md"
symbolKind: "Function"
---
> **parseDistribution**(`value`, `sourceUrl`, `expectedId?`, `testOrigin?`): [`ExternalAppDistribution`](/api/staging/3.0.0/app/Common/ExternalAppDistribution/interfaces/ExternalAppDistribution/)

Defined in: [src/Main/Functional/ExternalApps/Distribution/Descriptor.ts:128](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/Distribution/Descriptor.ts#L128)

Parses a data-only manifest and resolves relative URLs against the original document URL.

## Parameters

### value

`unknown`

Untrusted JSON; unknown fields never reach the returned descriptor.

### sourceUrl

`string`

Public document URL, retained even after CDN redirects.

### expectedId?

`string`

Optional Provider-declared identity; mismatches fail before caching.

### testOrigin?

`string`

Optional native-process test origin; never supplied by manifest contents.

## Returns

[`ExternalAppDistribution`](/api/staging/3.0.0/app/Common/ExternalAppDistribution/interfaces/ExternalAppDistribution/)

Validated presentation and target records, without executable commands/permissions.
