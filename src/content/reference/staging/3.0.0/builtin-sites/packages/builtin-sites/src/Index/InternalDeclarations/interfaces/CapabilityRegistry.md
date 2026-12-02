---
title: "CapabilityRegistry"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Built-in Sites · Index"
description: "Share contracts, never concrete Provider or Plugin class references."
displayPath: "Index/InternalDeclarations"
section: "builtin-sites"
sourceRef: "e8b28d4"
sourcePath: "packages/builtin-sites/src/Index/InternalDeclarations/interfaces/CapabilityRegistry.md"
symbolKind: "Interface"
---
Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PluginAPI.d.ts:17](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PluginAPI.d.ts#L17)

Share contracts, never concrete Provider or Plugin class references.

## Methods

### get()

> **get**\<`T`\>(`token`): `T` \| `undefined`

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PluginAPI.d.ts:21](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PluginAPI.d.ts#L21)

Returns a revocable method-only facade, or undefined when unsupported.

#### Type Parameters

##### T

`T` *extends* `object`

#### Parameters

##### token

[`CapabilityToken`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/CapabilityToken/)\<`T`\>

#### Returns

`T` \| `undefined`

### provide()

> **provide**\<`T`\>(`token`, `implementation`): [`Disposable`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/Disposable/)

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PluginAPI.d.ts:19](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PluginAPI.d.ts#L19)

Duplicate id/version ownership is rejected.

#### Type Parameters

##### T

`T` *extends* `object`

#### Parameters

##### token

[`CapabilityToken`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/CapabilityToken/)\<`T`\>

##### implementation

`T`

#### Returns

[`Disposable`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/Disposable/)
