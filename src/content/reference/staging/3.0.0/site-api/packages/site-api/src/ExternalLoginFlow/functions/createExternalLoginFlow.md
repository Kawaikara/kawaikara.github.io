---
title: "createExternalLoginFlow()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · ExternalLoginFlow"
description: "Registers a standard login-button bridge and owns pending-state, external browser cleanup, reinjection, and diagnostics for its lifetime."
displayPath: "ExternalLoginFlow"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/ExternalLoginFlow/functions/createExternalLoginFlow.md"
symbolKind: "Function"
---
> **createExternalLoginFlow**(`context`, `options`): [`SiteExternalLoginFlow`](/api/staging/3.0.0/site-api/ExternalLoginFlow/interfaces/SiteExternalLoginFlow/)

Defined in: [packages/site-api/src/ExternalLoginFlow.ts:40](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ExternalLoginFlow.ts#L40)

Registers a standard login-button bridge and owns pending-state, external
browser cleanup, reinjection, and diagnostics for its lifetime.

## Parameters

### context

[`SiteContext`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteContext/)

### options

[`SiteExternalLoginFlowOptions`](/api/staging/3.0.0/site-api/ExternalLoginFlow/interfaces/SiteExternalLoginFlowOptions/)

## Returns

[`SiteExternalLoginFlow`](/api/staging/3.0.0/site-api/ExternalLoginFlow/interfaces/SiteExternalLoginFlow/)
