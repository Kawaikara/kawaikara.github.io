---
title: "ApplicationLogImportFailure"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Describes one rejected external log import."
displayPath: "Common/IPC"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Common/IPC/interfaces/ApplicationLogImportFailure.md"
symbolKind: "Interface"
---
Defined in: [src/Common/IPC.ts:1164](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L1164)

Describes one rejected external log import.

## Properties

### fileName

> `readonly` **fileName**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Common/IPC.ts:1166](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L1166)

The selected file name value.

### reason

> `readonly` **reason**: [`ApplicationLogImportFailureReason`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLogImportFailureReason/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLogImportFailureReason/"><code>ApplicationLogImportFailureReason</code></a></span>

Defined in: [src/Common/IPC.ts:1168](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L1168)

The rejection reason value.
