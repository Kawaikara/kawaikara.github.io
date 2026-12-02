---
title: "ApplicationUpdateProgress"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Describes the application update progress contract."
displayPath: "Common/IPC"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Common/IPC/interfaces/ApplicationUpdateProgress.md"
symbolKind: "Interface"
---
Defined in: [src/Common/IPC.ts:662](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L662)

Describes the application update progress contract.

## Properties

### bytesPerSecond

> `readonly` **bytesPerSecond**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Common/IPC.ts:666](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L666)

The bytes per second value.

### percent

> `readonly` **percent**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Common/IPC.ts:664](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L664)

The percent value.

***

### total

> `readonly` **total**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Common/IPC.ts:670](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L670)

The total value.

***

### transferred

> `readonly` **transferred**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Common/IPC.ts:668](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L668)

The transferred value.
