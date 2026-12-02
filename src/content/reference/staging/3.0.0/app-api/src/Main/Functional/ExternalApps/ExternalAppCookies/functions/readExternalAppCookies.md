---
title: "readExternalAppCookies()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Reads cookies matching one invocation URL from the Provider-selected browser profile."
displayPath: "Main/Functional/ExternalApps/ExternalAppCookies"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/ExternalApps/ExternalAppCookies/functions/readExternalAppCookies.md"
symbolKind: "Function"
---
> **readExternalAppCookies**(`partition`, `url`): `Promise`\<readonly [`ExternalAppCookie`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppAdapter/interfaces/ExternalAppCookie/)[]\>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppCookies.ts:10](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/ExternalApps/ExternalAppCookies.ts#L10)

Reads cookies matching one invocation URL from the Provider-selected browser profile.

## Parameters

### partition

`string`

Trusted Provider runtime partition, never an adapter-supplied profile ID.

### url

`string`

Validated HTTPS source, also checked by the live grant broker before and after this call.

## Returns

`Promise`\<readonly [`ExternalAppCookie`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppAdapter/interfaces/ExternalAppCookie/)[]\>

Matching cookie values only; callers must keep them out of logs and renderer IPC.
