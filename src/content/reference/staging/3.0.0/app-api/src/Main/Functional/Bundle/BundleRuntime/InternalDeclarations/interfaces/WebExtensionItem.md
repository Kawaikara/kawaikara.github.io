---
title: "WebExtensionItem"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Provider-owned menu presentation."
displayPath: "Main/Functional/Bundle/BundleRuntime/InternalDeclarations"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/WebExtensionItem.md"
symbolKind: "Interface"
---
Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/WebExtension.d.ts:27](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/WebExtension.d.ts#L27)

Provider-owned menu presentation.

## Extends

- [`WebExtensionLabel`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/WebExtensionLabel/)

## Extended by

- [`WebExtensionContextItem`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/WebExtensionContextItem/)

## Properties

### action

> `readonly` **action**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/WebExtension.d.ts:31](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/WebExtension.d.ts#L31)

Provider-local action sent back to Kawaikara.

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/WebExtension.d.ts:29](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/WebExtension.d.ts#L29)

Stable identity within one menu.

***

### title

> `readonly` **title**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/WebExtension.d.ts:8](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/WebExtension.d.ts#L8)

Fallback text, or a locale reference resolved by Kawaikara before publication.

#### Inherited from

[`WebExtensionLabel`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/WebExtensionLabel/).[`title`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/WebExtensionLabel/#title)

***

### translations?

> `readonly` `optional` **translations?**: `Readonly`\<`Record`\<`string`, `string`\>\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>Readonly&lt;Record&lt;string, string&gt;&gt;</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/WebExtension.d.ts:10](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/WebExtension.d.ts#L10)

Optional inline translations; built-in Providers keep these in locale.json.

#### Inherited from

[`WebExtensionLabel`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/WebExtensionLabel/).[`translations`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/WebExtensionLabel/#translations)

***

### when?

> `readonly` `optional` **when?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/WebExtension.d.ts:33](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/WebExtension.d.ts#L33)

Optional boolean setting controlling visibility.
