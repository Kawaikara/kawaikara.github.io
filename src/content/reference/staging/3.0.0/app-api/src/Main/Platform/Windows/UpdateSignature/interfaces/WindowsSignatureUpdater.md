---
title: "WindowsSignatureUpdater"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Describes the Windows updater surface that exposes signature verification."
displayPath: "Main/Platform/Windows/UpdateSignature"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Platform/Windows/UpdateSignature/interfaces/WindowsSignatureUpdater.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Platform/Windows/UpdateSignature.ts:8](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Platform/Windows/UpdateSignature.ts#L8)

Describes the Windows updater surface that exposes signature verification.

## Properties

### verifyUpdateCodeSignature?

> `optional` **verifyUpdateCodeSignature?**: `VerifyUpdateCodeSignature`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>VerifyUpdateCodeSignature</code></span>

Defined in: [src/Main/Platform/Windows/UpdateSignature.ts:10](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Platform/Windows/UpdateSignature.ts#L10)

Verifies a downloaded NSIS installer before it can be executed.
