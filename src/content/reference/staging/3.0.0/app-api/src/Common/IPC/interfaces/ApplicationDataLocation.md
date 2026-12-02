---
title: "ApplicationDataLocation"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Describes the Windows next-launch data-root capability."
displayPath: "Common/IPC"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Common/IPC/interfaces/ApplicationDataLocation.md"
symbolKind: "Interface"
---
Defined in: [src/Common/IPC.ts:554](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L554)

Describes the Windows next-launch data-root capability.

## Properties

### canChange

> `readonly` **canChange**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Common/IPC.ts:560](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L560)

False for uninstalled development/test instances.

### currentPath

> `readonly` **currentPath**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:556](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L556)

Active UserRoot containing Electron and KawaiData.

***

### defaultPath

> `readonly` **defaultPath**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:558](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L558)

Platform default for this application/channel.
