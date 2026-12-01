---
title: "WindowsSignatureUpdater"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Defined in: src/Main/Platform/Windows/UpdateSignature.ts:8"
displayPath: "Main/Platform/Windows/UpdateSignature"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Main/Platform/Windows/UpdateSignature/interfaces/WindowsSignatureUpdater.md"
symbolKind: "Interface"
---
Describes the Windows updater surface that exposes signature verification.

## Properties

### verifyUpdateCodeSignature?

> `optional` **verifyUpdateCodeSignature?**: `VerifyUpdateCodeSignature`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>VerifyUpdateCodeSignature</code></span>

Defined in: [src/Main/Platform/Windows/UpdateSignature.ts:10](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/Platform/Windows/UpdateSignature.ts#L10)

Verifies a downloaded NSIS installer before it can be executed.
