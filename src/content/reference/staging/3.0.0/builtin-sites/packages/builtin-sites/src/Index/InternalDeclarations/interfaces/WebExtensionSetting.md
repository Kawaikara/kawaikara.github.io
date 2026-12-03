---
title: "WebExtensionSetting"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Built-in Sites · Index"
description: "Provider-declared boolean setting rendered by the adapter."
displayPath: "Index/InternalDeclarations"
section: "builtin-sites"
sourceRef: "549a353"
sourcePath: "packages/builtin-sites/src/Index/InternalDeclarations/interfaces/WebExtensionSetting.md"
symbolKind: "Interface"
---
Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/WebExtension.d.ts:20](https://github.com/fabyday/kawaikara/blob/549a353/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/WebExtension.d.ts#L20)

Provider-declared boolean setting rendered by the adapter.

## Extends

- [`WebExtensionLabel`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/WebExtensionLabel/)

## Properties

### defaultValue

> `readonly` **defaultValue**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/WebExtension.d.ts:24](https://github.com/fabyday/kawaikara/blob/549a353/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/WebExtension.d.ts#L24)

Initial value when the Provider is enabled.

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/WebExtension.d.ts:22](https://github.com/fabyday/kawaikara/blob/549a353/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/WebExtension.d.ts#L22)

Provider-local stable key.

***

### title

> `readonly` **title**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/WebExtension.d.ts:8](https://github.com/fabyday/kawaikara/blob/549a353/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/WebExtension.d.ts#L8)

Fallback text, or a locale reference resolved by Kawaikara before publication.

#### Inherited from

[`WebExtensionLabel`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/WebExtensionLabel/).[`title`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/WebExtensionLabel/#title)

***

### translations?

> `readonly` `optional` **translations?**: `Readonly`\<`Record`\<`string`, `string`\>\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>Readonly&lt;Record&lt;string, string&gt;&gt;</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/WebExtension.d.ts:10](https://github.com/fabyday/kawaikara/blob/549a353/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/WebExtension.d.ts#L10)

Optional inline translations; built-in Providers keep these in locale.json.

#### Inherited from

[`WebExtensionLabel`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/WebExtensionLabel/).[`translations`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/WebExtensionLabel/#translations)
