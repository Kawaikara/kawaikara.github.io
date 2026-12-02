---
title: "Grant"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "One desktop-approved origin and operation scope."
displayPath: "Main/Functional/ExternalApps/WebExtensionSession"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/ExternalApps/WebExtensionSession/interfaces/Grant.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/ExternalApps/WebExtensionSession.ts:6](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/WebExtensionSession.ts#L6)

One desktop-approved origin and operation scope.

## Properties

### actions

> **actions**: `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string[]</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionSession.ts:12](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/WebExtensionSession.ts#L12)

Explicitly enabled operations.

### id

> **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionSession.ts:8](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/WebExtensionSession.ts#L8)

Provider identity.

***

### key

> **key**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionSession.ts:10](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/WebExtensionSession.ts#L10)

Scope fingerprint; additions invalidate previous consent.

***

### settings

> **settings**: `Record`\<`string`, `boolean`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>Record&lt;string, boolean&gt;</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/WebExtensionSession.ts:14](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/WebExtensionSession.ts#L14)

Provider-declared browser preference values.
