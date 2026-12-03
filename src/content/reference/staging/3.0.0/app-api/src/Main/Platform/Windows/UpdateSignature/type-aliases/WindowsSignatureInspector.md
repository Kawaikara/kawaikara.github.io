---
title: "WindowsSignatureInspector"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Reads Authenticode identities for the current executable and downloaded installer."
displayPath: "Main/Platform/Windows/UpdateSignature"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Platform/Windows/UpdateSignature/type-aliases/WindowsSignatureInspector.md"
symbolKind: "Type Alias"
---
> **WindowsSignatureInspector** = (`currentExecutablePath`, `updateInstallerPath`) => `Promise`\<[`WindowsSignatureInspection`](/api/staging/3.0.0/app/Main/Platform/Windows/UpdateSignature/interfaces/WindowsSignatureInspection/)\>

Defined in: [src/Main/Platform/Windows/UpdateSignature.ts:38](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Platform/Windows/UpdateSignature.ts#L38)

Reads Authenticode identities for the current executable and downloaded installer.

## Parameters

### currentExecutablePath

`string`

### updateInstallerPath

`string`

## Returns

`Promise`\<[`WindowsSignatureInspection`](/api/staging/3.0.0/app/Main/Platform/Windows/UpdateSignature/interfaces/WindowsSignatureInspection/)\>
