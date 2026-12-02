---
title: "ApplicationUpdateSignal"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Describes the application update signal contract."
displayPath: "Main/Functional/Update/ApplicationUpdates"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Update/ApplicationUpdates/interfaces/ApplicationUpdateSignal.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Update/ApplicationUpdates.ts:7](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Update/ApplicationUpdates.ts#L7)

Describes the application update signal contract.

## Properties

### available

> `readonly` **available**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Update/ApplicationUpdates.ts:9](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Update/ApplicationUpdates.ts#L9)

Whether the available option is enabled.

### releaseNotes?

> `readonly` `optional` **releaseNotes?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Update/ApplicationUpdates.ts:13](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Update/ApplicationUpdates.ts#L13)

The release notes value.

***

### version

> `readonly` **version**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Update/ApplicationUpdates.ts:11](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Update/ApplicationUpdates.ts#L11)

The version value.
