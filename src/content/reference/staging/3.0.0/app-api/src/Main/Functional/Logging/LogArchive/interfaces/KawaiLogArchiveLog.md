---
title: "KawaiLogArchiveLog"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Describes one safely validated log read from an archive."
displayPath: "Main/Functional/Logging/LogArchive"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Logging/LogArchive/interfaces/KawaiLogArchiveLog.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Logging/LogArchive.ts:75](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Logging/LogArchive.ts#L75)

Describes one safely validated log read from an archive.

## Properties

### contents

> `readonly` **contents**: `Buffer`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>Buffer</code></span>

Defined in: [src/Main/Functional/Logging/LogArchive.ts:79](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Logging/LogArchive.ts#L79)

The validated log contents value.

### fileName

> `readonly` **fileName**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Logging/LogArchive.ts:77](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Logging/LogArchive.ts#L77)

The original file name value.
