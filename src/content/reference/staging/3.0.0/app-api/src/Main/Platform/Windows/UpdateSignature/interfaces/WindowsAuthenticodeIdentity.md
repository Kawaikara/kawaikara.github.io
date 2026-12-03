---
title: "WindowsAuthenticodeIdentity"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Describes one Authenticode identity returned by PowerShell."
displayPath: "Main/Platform/Windows/UpdateSignature"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Platform/Windows/UpdateSignature/interfaces/WindowsAuthenticodeIdentity.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Platform/Windows/UpdateSignature.ts:14](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Platform/Windows/UpdateSignature.ts#L14)

Describes one Authenticode identity returned by PowerShell.

## Properties

### chainStatus

> `readonly` **chainStatus**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [src/Main/Platform/Windows/UpdateSignature.ts:26](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Platform/Windows/UpdateSignature.ts#L26)

The remaining chain errors after allowing an unknown certificate authority.

### chainValid

> `readonly` **chainValid**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Platform/Windows/UpdateSignature.ts:24](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Platform/Windows/UpdateSignature.ts#L24)

Whether the certificate chain is valid when its self-signed root is pinned.

***

### path

> `readonly` **path**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Platform/Windows/UpdateSignature.ts:16](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Platform/Windows/UpdateSignature.ts#L16)

The exact file inspected by PowerShell.

***

### status

> `readonly` **status**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Platform/Windows/UpdateSignature.ts:18](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Platform/Windows/UpdateSignature.ts#L18)

The Authenticode status name.

***

### subject

> `readonly` **subject**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Platform/Windows/UpdateSignature.ts:22](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Platform/Windows/UpdateSignature.ts#L22)

The signer certificate distinguished name.

***

### thumbprint

> `readonly` **thumbprint**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Platform/Windows/UpdateSignature.ts:20](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Platform/Windows/UpdateSignature.ts#L20)

The signer certificate SHA-1 thumbprint.
