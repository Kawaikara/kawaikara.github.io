---
title: "ExternalAppResult"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Defined in: ../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/ExternalApps.d.ts:58"
displayPath: "Main/Functional/Bundle/BundleRuntime/InternalDeclarations"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ExternalAppResult.md"
symbolKind: "Type Alias"
---
> **ExternalAppResult** = \{ `accepted`: `true`; `requestId?`: `string`; `value?`: `unknown`; \} \| \{ `accepted`: `false`; `code`: `string`; `recoverable`: `boolean`; \}

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/ExternalApps.d.ts:58](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/ExternalApps.d.ts#L58)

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
