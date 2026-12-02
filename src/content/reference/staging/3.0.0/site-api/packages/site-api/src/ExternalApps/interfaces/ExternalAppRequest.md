---
title: "ExternalAppRequest"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · ExternalApps"
description: "Opaque adapter-owned call; the manager does not interpret application parameters."
displayPath: "ExternalApps"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/ExternalApps/interfaces/ExternalAppRequest.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/ExternalApps.ts:56](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/ExternalApps.ts#L56)

Opaque adapter-owned call; the manager does not interpret application parameters.

## Properties

### action

> `readonly` **action**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/ExternalApps.ts:58](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/ExternalApps.ts#L58)

Exported adapter function name.

### parameters?

> `readonly` `optional` **parameters?**: [`unknown`](https://www.typescriptlang.org/docs/handbook/2/functions.html#unknown)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#unknown"><code>unknown</code></a></span>

Defined in: [packages/site-api/src/ExternalApps.ts:60](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/ExternalApps.ts#L60)

Function-specific input validated by the external app's adapter.
