---
title: "normalizeShortFormVideoPublisher()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · ShortFormVideo"
description: "Convert untrusted publisher data to a new normalized record. Requires a nonempty trimmed string id; missing labels fall back to that id. Trims an optional handle and keeps imageUrl only with an HTTPS prefix. Invalid roots return undefined; image URLs are not fetched or fully validated."
displayPath: "ShortFormVideo"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/ShortFormVideo/functions/normalizeShortFormVideoPublisher.md"
symbolKind: "Function"
---
> **normalizeShortFormVideoPublisher**(`value`): [`ShortFormVideoPublisher`](/api/staging/3.0.0/site-api/ShortFormVideo/interfaces/ShortFormVideoPublisher/) \| `undefined`

Defined in: [packages/site-api/src/ShortFormVideo.ts:120](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ShortFormVideo.ts#L120)

Convert untrusted publisher data to a new normalized record. Requires a nonempty
trimmed string id; missing labels fall back to that id. Trims an optional handle
and keeps imageUrl only with an HTTPS prefix. Invalid roots return undefined;
image URLs are not fetched or fully validated.

## Parameters

### value

`unknown`

## Returns

[`ShortFormVideoPublisher`](/api/staging/3.0.0/site-api/ShortFormVideo/interfaces/ShortFormVideoPublisher/) \| `undefined`
