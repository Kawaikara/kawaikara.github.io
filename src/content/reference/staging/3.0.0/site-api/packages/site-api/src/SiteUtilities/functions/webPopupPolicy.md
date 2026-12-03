---
title: "webPopupPolicy()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteUtilities"
description: "Preserve popup/opener login flows: empty URLs, about:blank and HTTP(S) URLs return popup; other schemes return deny. This checks a scheme prefix, not a trusted-host allowlist."
displayPath: "SiteUtilities"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/SiteUtilities/functions/webPopupPolicy.md"
symbolKind: "Function"
---
> **webPopupPolicy**(`url`): [`NewWindowPolicy`](/api/staging/3.0.0/site-api/SiteContext/type-aliases/NewWindowPolicy/)

Defined in: [packages/site-api/src/SiteUtilities.ts:20](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteUtilities.ts#L20)

Preserve popup/opener login flows: empty URLs, about:blank and HTTP(S) URLs
return popup; other schemes return deny. This checks a scheme prefix, not a
trusted-host allowlist.

## Parameters

### url

`string`

## Returns

[`NewWindowPolicy`](/api/staging/3.0.0/site-api/SiteContext/type-aliases/NewWindowPolicy/)
