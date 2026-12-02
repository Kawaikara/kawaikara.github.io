---
title: "ShortcutConflict"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Describes the shortcut conflict contract."
displayPath: "Renderer/View/Preference/Types"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Renderer/View/Preference/Types/interfaces/ShortcutConflict.md"
symbolKind: "Interface"
---
Defined in: [src/Renderer/View/Preference/Types.ts:44](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Preference/Types.ts#L44)

Describes the shortcut conflict contract.

## Properties

### conflictingIds

> `readonly` **conflictingIds**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [src/Renderer/View/Preference/Types.ts:48](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Preference/Types.ts#L48)

The conflicting IDs value.

### previousShortcuts

> `readonly` **previousShortcuts**: `Readonly`\<`Record`\<`string`, `string`\>\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>Readonly&lt;Record&lt;string, string&gt;&gt;</code></a></span>

Defined in: [src/Renderer/View/Preference/Types.ts:50](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Preference/Types.ts#L50)

The previous shortcuts value.

***

### targetId

> `readonly` **targetId**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Renderer/View/Preference/Types.ts:46](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Preference/Types.ts#L46)

The target ID value.
