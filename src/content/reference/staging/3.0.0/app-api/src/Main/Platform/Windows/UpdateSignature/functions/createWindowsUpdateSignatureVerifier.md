---
title: "createWindowsUpdateSignatureVerifier()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Creates a verifier that falls back to exact signer continuity for an untrusted root only."
displayPath: "Main/Platform/Windows/UpdateSignature"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Platform/Windows/UpdateSignature/functions/createWindowsUpdateSignatureVerifier.md"
symbolKind: "Function"
---
> **createWindowsUpdateSignatureVerifier**(`defaultVerifier`, `currentExecutablePath`, `logger`, `inspect?`): `VerifyUpdateCodeSignature`

Defined in: [src/Main/Platform/Windows/UpdateSignature.ts:94](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Platform/Windows/UpdateSignature.ts#L94)

Creates a verifier that falls back to exact signer continuity for an untrusted root only.

## Parameters

### defaultVerifier

`VerifyUpdateCodeSignature`

### currentExecutablePath

`string`

### logger

[`UpdateLogger`](/api/staging/3.0.0/app/Main/Platform/UpdateLogger/interfaces/UpdateLogger/)

### inspect?

[`WindowsSignatureInspector`](/api/staging/3.0.0/app/Main/Platform/Windows/UpdateSignature/type-aliases/WindowsSignatureInspector/) = `inspectWindowsUpdateSignatures`

## Returns

`VerifyUpdateCodeSignature`
