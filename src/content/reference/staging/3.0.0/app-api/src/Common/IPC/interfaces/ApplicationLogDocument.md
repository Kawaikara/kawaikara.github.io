---
title: "ApplicationLogDocument"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Describes an application log document."
displayPath: "Common/IPC"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Common/IPC/interfaces/ApplicationLogDocument.md"
symbolKind: "Interface"
---
Defined in: [src/Common/IPC.ts:1123](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L1123)

Describes an application log document.

## Properties

### entries

> `readonly` **entries**: readonly [`ApplicationLogEntry`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogEntry/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogEntry/"><code>readonly ApplicationLogEntry[]</code></a></span>

Defined in: [src/Common/IPC.ts:1129](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L1129)

The parsed entries value.

### file

> `readonly` **file**: [`ApplicationLogFileSummary`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogFileSummary/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogFileSummary/"><code>ApplicationLogFileSummary</code></a></span>

Defined in: [src/Common/IPC.ts:1125](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L1125)

The source file summary value.

***

### metadata?

> `readonly` `optional` **metadata?**: [`ApplicationLogMetadata`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogMetadata/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogMetadata/"><code>ApplicationLogMetadata</code></a></span>

Defined in: [src/Common/IPC.ts:1127](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L1127)

The validated Kawaikara metadata header, when present.

***

### truncated

> `readonly` **truncated**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Common/IPC.ts:1131](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L1131)

Whether older entries were omitted to keep rendering responsive.
