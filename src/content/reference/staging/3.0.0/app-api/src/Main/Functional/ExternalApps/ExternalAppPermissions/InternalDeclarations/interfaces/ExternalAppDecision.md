---
title: "ExternalAppDecision"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Internal prompt result; undefined is cancellation, while an empty grant list is explicit approval."
displayPath: "Main/Functional/ExternalApps/ExternalAppPermissions/InternalDeclarations"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/ExternalApps/ExternalAppPermissions/InternalDeclarations/interfaces/ExternalAppDecision.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/ExternalApps/ExternalAppPermissions.ts:25](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/ExternalAppPermissions.ts#L25)

Internal prompt result; undefined is cancellation, while an empty grant list is explicit approval.

## Properties

### choices?

> `readonly` `optional` **choices?**: `Readonly`\<`Record`\<`string`, `"deny"` \| `"once"` \| `"always"`\>\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>Readonly&lt;Record&lt;string, &quot;deny&quot; | &quot;once&quot; | &quot;always&quot;&gt;&gt;</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppPermissions.ts:31](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/ExternalAppPermissions.ts#L31)

Explicit choices from the current approval UI.

### grants

> `readonly` **grants**: `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string[]</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppPermissions.ts:27](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/ExternalAppPermissions.ts#L27)

Approved declaration-local permission identities.

***

### remember

> `readonly` **remember**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppPermissions.ts:29](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/ExternalAppPermissions.ts#L29)

Whether a per-use cookie approval should persist for this Provider.
