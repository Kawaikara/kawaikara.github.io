---
title: "ExternalLogGroupMetadata"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Describes an external log group metadata document."
displayPath: "Main/Functional/Logging/LogRepository"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Logging/LogRepository/interfaces/ExternalLogGroupMetadata.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Logging/LogRepository.ts:41](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Logging/LogRepository.ts#L41)

Describes an external log group metadata document.

## Properties

### alias

> `readonly` **alias**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Logging/LogRepository.ts:47](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Logging/LogRepository.ts#L47)

The user-assigned alias value.

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Logging/LogRepository.ts:45](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Logging/LogRepository.ts#L45)

The stable readable group ID value.

***

### importedAt

> `readonly` **importedAt**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Logging/LogRepository.ts:51](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Logging/LogRepository.ts#L51)

The import timestamp value.

***

### schemaVersion

> `readonly` **schemaVersion**: `1`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>1</code></span>

Defined in: [src/Main/Functional/Logging/LogRepository.ts:43](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Logging/LogRepository.ts#L43)

The metadata schema version value.

***

### sourceDeviceIds

> `readonly` **sourceDeviceIds**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [src/Main/Functional/Logging/LogRepository.ts:49](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Logging/LogRepository.ts#L49)

The source installation ID values.
