---
title: "RegisteredFileDrop"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "One installed Provider's declarative file-drop route."
displayPath: "Main/Manager/DragDropManager"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Manager/DragDropManager/interfaces/RegisteredFileDrop.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Manager/DragDropManager.ts:11](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/DragDropManager.ts#L11)

One installed Provider's declarative file-drop route.

## Properties

### descriptor

> `readonly` **descriptor**: [`ProviderFileDropDescriptor`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ProviderFileDropDescriptor/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ProviderFileDropDescriptor/"><code>ProviderFileDropDescriptor</code></a></span>

Defined in: [src/Main/Manager/DragDropManager.ts:17](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/DragDropManager.ts#L17)

Validated, detached registration policy.

### providerId

> `readonly` **providerId**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Manager/DragDropManager.ts:13](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/DragDropManager.ts#L13)

Registration owner; never supplied by an untrusted page.

***

### title

> `readonly` **title**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Manager/DragDropManager.ts:15](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/DragDropManager.ts#L15)

Provider display name for conflict resolution.
