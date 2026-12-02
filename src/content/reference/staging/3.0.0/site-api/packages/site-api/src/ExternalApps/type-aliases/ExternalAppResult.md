---
title: "ExternalAppResult"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · ExternalApps"
description: "Acceptance means handed off to the application, not completion of its background job."
displayPath: "ExternalApps"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/ExternalApps/type-aliases/ExternalAppResult.md"
symbolKind: "Type Alias"
---
> **ExternalAppResult** = \{ `accepted`: `true`; `requestId?`: `string`; `value?`: `unknown`; \} \| \{ `accepted`: `false`; `code`: `string`; `recoverable`: `boolean`; \}

Defined in: [packages/site-api/src/ExternalApps.ts:64](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ExternalApps.ts#L64)

Acceptance means handed off to the application, not completion of its background job.

## Union Members

### Type Literal

\{ `accepted`: `true`; `requestId?`: `string`; `value?`: `unknown`; \}

#### accepted

> `readonly` **accepted**: `true`

The transport accepted the handoff.

#### requestId?

> `readonly` `optional` **requestId?**: `string`

Correlation identity, when supported by the transport.

#### value?

> `readonly` `optional` **value?**: `unknown`

Optional function result whose schema belongs to this adapter.

### Type Literal

\{ `accepted`: `false`; `code`: `string`; `recoverable`: `boolean`; \}

#### accepted

> `readonly` **accepted**: `false`

No handoff was accepted.

#### code

> `readonly` **code**: `string`

Adapter-specific failure or unavailable/permission-denied/unsupported-action.

#### recoverable

> `readonly` **recoverable**: `boolean`

Whether user action or application recovery may allow a retry.
