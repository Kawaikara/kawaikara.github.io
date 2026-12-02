---
title: "configureWindowsUpdateSignatureVerification()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Installs certificate-continuity verification without weakening normal Authenticode checks."
displayPath: "Main/Platform/Windows/UpdateSignature"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Platform/Windows/UpdateSignature/functions/configureWindowsUpdateSignatureVerification.md"
symbolKind: "Function"
---
> **configureWindowsUpdateSignatureVerification**(`updater`, `currentExecutablePath`, `logger`): `void`

Defined in: [src/Main/Platform/Windows/UpdateSignature.ts:77](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Platform/Windows/UpdateSignature.ts#L77)

Installs certificate-continuity verification without weakening normal Authenticode checks.

## Parameters

### updater

`AppUpdater`

### currentExecutablePath

`string`

### logger

[`UpdateLogger`](/api/staging/3.0.0/app/Main/Platform/UpdateLogger/interfaces/UpdateLogger/)

## Returns

`void`
