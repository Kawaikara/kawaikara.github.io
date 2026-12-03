---
title: "launchExternalApplication()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Launches a validated custom protocol through its native app or registered OS handler."
displayPath: "Main/Platform/ExternalApplication"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Platform/ExternalApplication/functions/launchExternalApplication.md"
symbolKind: "Function"
---
> **launchExternalApplication**(`url`, `appPath?`): `Promise`\<`void`\>

Defined in: [src/Main/Platform/ExternalApplication.ts:112](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Platform/ExternalApplication.ts#L112)

Launches a validated custom protocol through its native app or registered OS handler.

## Parameters

### url

`string`

Provider-serialized URL already checked against the declared scheme.

### appPath?

`string`

Optional validated macOS bundle path from native/test discovery.

## Returns

`Promise`\<`void`\>

## Throws

Sanitized launch failure without exposing callback credentials in command errors.
