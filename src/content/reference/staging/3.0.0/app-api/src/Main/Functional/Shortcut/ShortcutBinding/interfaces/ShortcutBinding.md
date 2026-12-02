---
title: "ShortcutBinding"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "A feature-owned action exposed to the generic shortcut dispatcher."
displayPath: "Main/Functional/Shortcut/ShortcutBinding"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Shortcut/ShortcutBinding/interfaces/ShortcutBinding.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Shortcut/ShortcutBinding.ts:4](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Shortcut/ShortcutBinding.ts#L4)

A feature-owned action exposed to the generic shortcut dispatcher.

## Properties

### allowWhileEditing?

> `readonly` `optional` **allowWhileEditing?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Shortcut/ShortcutBinding.ts:12](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Shortcut/ShortcutBinding.ts#L12)

Whether the action may run in an editor; false by default.

### defaultKey

> `readonly` **defaultKey**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Shortcut/ShortcutBinding.ts:8](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Shortcut/ShortcutBinding.ts#L8)

Default Electron accelerator; an empty value leaves this action unbound.

***

### global?

> `readonly` `optional` **global?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Shortcut/ShortcutBinding.ts:14](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Shortcut/ShortcutBinding.ts#L14)

Whether this binding currently needs OS-global registration.

***

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Shortcut/ShortcutBinding.ts:6](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Shortcut/ShortcutBinding.ts#L6)

Stable identity used for overrides and global-registration reconciliation.

***

### repeatable?

> `readonly` `optional` **repeatable?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Shortcut/ShortcutBinding.ts:10](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Shortcut/ShortcutBinding.ts#L10)

Whether held key-down events may invoke the action; false by default.

## Methods

### run()

> **run**(): `void` \| `Promise`\<`void`\>

Defined in: [src/Main/Functional/Shortcut/ShortcutBinding.ts:16](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Shortcut/ShortcutBinding.ts#L16)

Executes the feature action; the dispatcher catches synchronous and asynchronous failures.

#### Returns

`void` \| `Promise`\<`void`\>
