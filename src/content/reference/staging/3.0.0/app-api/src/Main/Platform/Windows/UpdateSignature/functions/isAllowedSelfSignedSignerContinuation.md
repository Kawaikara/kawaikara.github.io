---
title: "isAllowedSelfSignedSignerContinuation()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Checks a self-signed installer against the exact signer of the installed executable."
displayPath: "Main/Platform/Windows/UpdateSignature"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Platform/Windows/UpdateSignature/functions/isAllowedSelfSignedSignerContinuation.md"
symbolKind: "Function"
---
> **isAllowedSelfSignedSignerContinuation**(`inspection`, `currentExecutablePath`, `updateInstallerPath`, `publisherNames`): `boolean`

Defined in: [src/Main/Platform/Windows/UpdateSignature.ts:141](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Platform/Windows/UpdateSignature.ts#L141)

Checks a self-signed installer against the exact signer of the installed executable.

## Parameters

### inspection

[`WindowsSignatureInspection`](/api/staging/3.0.0/app/Main/Platform/Windows/UpdateSignature/interfaces/WindowsSignatureInspection/)

### currentExecutablePath

`string`

### updateInstallerPath

`string`

### publisherNames

readonly `string`[]

## Returns

`boolean`
