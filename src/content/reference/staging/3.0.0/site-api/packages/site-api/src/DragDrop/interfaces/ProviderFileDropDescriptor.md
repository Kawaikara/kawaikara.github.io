---
title: "ProviderFileDropDescriptor"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · DragDrop"
description: "Declarative routing; matching must not instantiate or navigate a Provider."
displayPath: "DragDrop"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/DragDrop/interfaces/ProviderFileDropDescriptor.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/DragDrop.ts:5](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/DragDrop.ts#L5)

Declarative routing; matching must not instantiate or navigate a Provider.

## Properties

### action

> `readonly` **action**: `"open-local-video"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;open-local-video&quot;</code></span>

Defined in: [packages/site-api/src/DragDrop.ts:11](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/DragDrop.ts#L11)

App-owned Video handoff; additional payloads/actions are not implemented yet.

### extensions

> `readonly` **extensions**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [packages/site-api/src/DragDrop.ts:9](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/DragDrop.ts#L9)

Lowercase extensions including the dot; MIME alone is not trusted.

***

### scope

> `readonly` **scope**: [`FileDropScope`](/api/staging/3.0.0/site-api/DragDrop/type-aliases/FileDropScope/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/DragDrop/type-aliases/FileDropScope/"><code>FileDropScope</code></a></span>

Defined in: [packages/site-api/src/DragDrop.ts:7](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/DragDrop.ts#L7)

Global works over any Provider; local only over this Provider.
