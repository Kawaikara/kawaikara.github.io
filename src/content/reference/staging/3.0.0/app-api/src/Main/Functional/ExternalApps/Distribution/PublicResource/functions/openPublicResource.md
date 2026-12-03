---
title: "openPublicResource()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Opens a bounded public HTTPS request without Electron cookies, credentials, or private network access. DNS results are checked and pinned to the socket; every redirect repeats validation."
displayPath: "Main/Functional/ExternalApps/Distribution/PublicResource"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/ExternalApps/Distribution/PublicResource/functions/openPublicResource.md"
symbolKind: "Function"
---
> **openPublicResource**(`value`, `signal`, `redirects?`, `testOrigin?`): `Promise`\<`IncomingMessage`\>

Defined in: [src/Main/Functional/ExternalApps/Distribution/PublicResource.ts:44](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/Distribution/PublicResource.ts#L44)

Opens a bounded public HTTPS request without Electron cookies, credentials, or private network access.
DNS results are checked and pinned to the socket; every redirect repeats validation.

## Parameters

### value

`string`

### signal

`AbortSignal`

### redirects?

`number` = `0`

### testOrigin?

`string`

## Returns

`Promise`\<`IncomingMessage`\>
