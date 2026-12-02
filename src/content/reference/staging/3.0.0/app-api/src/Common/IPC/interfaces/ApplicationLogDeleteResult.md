---
title: "ApplicationLogDeleteResult"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Describes the result of deleting selected log files."
displayPath: "Common/IPC"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Common/IPC/interfaces/ApplicationLogDeleteResult.md"
symbolKind: "Interface"
---
Defined in: [src/Common/IPC.ts:1148](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L1148)

Describes the result of deleting selected log files.

## Properties

### deleted

> `readonly` **deleted**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Common/IPC.ts:1150](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L1150)

The number of deleted log files.

### skipped

> `readonly` **skipped**: readonly [`ApplicationLogFileReference`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogFileReference/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogFileReference/"><code>readonly ApplicationLogFileReference[]</code></a></span>

Defined in: [src/Common/IPC.ts:1152](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L1152)

The log files skipped because they are active or unavailable.
