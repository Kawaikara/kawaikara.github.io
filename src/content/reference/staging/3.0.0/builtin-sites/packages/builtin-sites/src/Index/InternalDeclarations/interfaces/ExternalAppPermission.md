---
title: "ExternalAppPermission"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Built-in Sites · Index"
description: "One independently approvable resource access declaration supplied by an adapter."
displayPath: "Index/InternalDeclarations"
section: "builtin-sites"
sourceRef: "e8b28d4"
sourcePath: "packages/builtin-sites/src/Index/InternalDeclarations/interfaces/ExternalAppPermission.md"
symbolKind: "Interface"
---
Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/ExternalApps.d.ts:4](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/ExternalApps.d.ts#L4)

One independently approvable resource access declaration supplied by an adapter.

## Properties

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/ExternalApps.d.ts:6](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/ExternalApps.d.ts#L6)

Adapter-local identifier referenced by action requirements.

### kind

> `readonly` **kind**: [`ExternalAppPermissionKind`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/ExternalAppPermissionKind/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/ExternalAppPermissionKind/"><code>ExternalAppPermissionKind</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/ExternalApps.d.ts:8](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/ExternalApps.d.ts#L8)

Host operation whose implementation remains inside Kawaikara.

***

### origins

> `readonly` **origins**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/ExternalApps.d.ts:10](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/ExternalApps.d.ts#L10)

Exact HTTPS origins; cookies never use a wildcard domain grant.
