---
title: "matchesSiteUrlHost()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteUtilities"
description: "Match an HTTP(S) URL host against a case-insensitive allowlist, including subdomains at a dot boundary. Returns false when no HTTP(S) host prefix is found. This helper is not full URL validation or a private-network policy."
displayPath: "SiteUtilities"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/SiteUtilities/functions/matchesSiteUrlHost.md"
symbolKind: "Function"
---
> **matchesSiteUrlHost**(`value`, `hosts`): `boolean`

Defined in: [packages/site-api/src/SiteUtilities.ts:50](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteUtilities.ts#L50)

Match an HTTP(S) URL host against a case-insensitive allowlist, including
subdomains at a dot boundary. Returns false when no HTTP(S) host prefix is
found. This helper is not full URL validation or a private-network policy.

## Parameters

### value

`string`

### hosts

readonly `string`[]

## Returns

`boolean`
