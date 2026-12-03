---
title: "LocalDistributionTest"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "One explicit loopback fixture replaces a single Provider-declared app source for this process."
displayPath: "Main/Functional/ExternalApps/Distribution/LocalTesting"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/ExternalApps/Distribution/LocalTesting/interfaces/LocalDistributionTest.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/ExternalApps/Distribution/LocalTesting.ts:4](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/Distribution/LocalTesting.ts#L4)

One explicit loopback fixture replaces a single Provider-declared app source for this process.

## Properties

### appId

> `readonly` **appId**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/Distribution/LocalTesting.ts:8](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/Distribution/LocalTesting.ts#L8)

Product identity whose manifest may be replaced.

### manifestUrl

> `readonly` **manifestUrl**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/Distribution/LocalTesting.ts:10](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/Distribution/LocalTesting.ts#L10)

Test document, including icon/artifact URLs resolved relative to it.

***

### origin

> `readonly` **origin**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/Distribution/LocalTesting.ts:6](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/Distribution/LocalTesting.ts#L6)

Exact HTTP loopback origin; arbitrary local networks remain inaccessible.
