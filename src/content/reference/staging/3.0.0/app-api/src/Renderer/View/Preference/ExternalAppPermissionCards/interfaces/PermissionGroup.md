---
title: "PermissionGroup"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "One visible capability with the exact declaration IDs submitted to Main."
displayPath: "Renderer/View/Preference/ExternalAppPermissionCards"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Renderer/View/Preference/ExternalAppPermissionCards/interfaces/PermissionGroup.md"
symbolKind: "Interface"
---
Defined in: [src/Renderer/View/Preference/ExternalAppPermissionCards.tsx:11](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Preference/ExternalAppPermissionCards.tsx#L11)

One visible capability with the exact declaration IDs submitted to Main.

## Properties

### ids

> `readonly` **ids**: `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string[]</code></a></span>

Defined in: [src/Renderer/View/Preference/ExternalAppPermissionCards.tsx:15](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Preference/ExternalAppPermissionCards.tsx#L15)

Original permission identities, retained for consent validation.

### kind

> `readonly` **kind**: [`ExternalAppPermissionKind`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ExternalAppPermissionKind/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ExternalAppPermissionKind/"><code>ExternalAppPermissionKind</code></a></span>

Defined in: [src/Renderer/View/Preference/ExternalAppPermissionCards.tsx:13](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Preference/ExternalAppPermissionCards.tsx#L13)

Host capability; different kinds must never share a decision.

***

### origins

> `readonly` **origins**: `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string[]</code></a></span>

Defined in: [src/Renderer/View/Preference/ExternalAppPermissionCards.tsx:17](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Preference/ExternalAppPermissionCards.tsx#L17)

Unique exact origins; no wildcard or domain widening.
