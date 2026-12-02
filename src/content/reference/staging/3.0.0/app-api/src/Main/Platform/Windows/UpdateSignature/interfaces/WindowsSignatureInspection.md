---
title: "WindowsSignatureInspection"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Describes both sides of a Windows signer-continuity check."
displayPath: "Main/Platform/Windows/UpdateSignature"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Platform/Windows/UpdateSignature/interfaces/WindowsSignatureInspection.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Platform/Windows/UpdateSignature.ts:30](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Platform/Windows/UpdateSignature.ts#L30)

Describes both sides of a Windows signer-continuity check.

## Properties

### current

> `readonly` **current**: [`WindowsAuthenticodeIdentity`](/api/staging/3.0.0/app/Main/Platform/Windows/UpdateSignature/interfaces/WindowsAuthenticodeIdentity/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Platform/Windows/UpdateSignature/interfaces/WindowsAuthenticodeIdentity/"><code>WindowsAuthenticodeIdentity</code></a></span>

Defined in: [src/Main/Platform/Windows/UpdateSignature.ts:32](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Platform/Windows/UpdateSignature.ts#L32)

The currently installed application executable.

### update

> `readonly` **update**: [`WindowsAuthenticodeIdentity`](/api/staging/3.0.0/app/Main/Platform/Windows/UpdateSignature/interfaces/WindowsAuthenticodeIdentity/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Platform/Windows/UpdateSignature/interfaces/WindowsAuthenticodeIdentity/"><code>WindowsAuthenticodeIdentity</code></a></span>

Defined in: [src/Main/Platform/Windows/UpdateSignature.ts:34](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Platform/Windows/UpdateSignature.ts#L34)

The newly downloaded NSIS installer.
