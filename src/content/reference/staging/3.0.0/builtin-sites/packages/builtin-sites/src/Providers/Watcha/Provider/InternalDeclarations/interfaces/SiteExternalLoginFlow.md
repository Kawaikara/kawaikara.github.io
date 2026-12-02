---
title: "SiteExternalLoginFlow"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Built-in Sites · Providers"
description: "Describes the site external login flow contract."
displayPath: "Providers/Watcha/Provider/InternalDeclarations"
section: "builtin-sites"
sourceRef: "5170c4d"
sourcePath: "packages/builtin-sites/src/Providers/Watcha/Provider/InternalDeclarations/interfaces/SiteExternalLoginFlow.md"
symbolKind: "Interface"
---
Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/ExternalLoginFlow.d.ts:17](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/ExternalLoginFlow.d.ts#L17)

Describes the site external login flow contract.

## Extends

- [`Disposable`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/Disposable/)

## Methods

### dispose()

> **dispose**(): `void`

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Disposable.d.ts:10](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Disposable.d.ts#L10)

Release resources owned by this registration. The concrete registration defines
whether release is synchronous and whether errors propagate.

#### Returns

`void`

#### Inherited from

[`Disposable`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/Disposable/).[`dispose`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/Disposable/#dispose)

### handleAction()

> **handleAction**(`action`): `Promise`\<`boolean`\>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/ExternalLoginFlow.d.ts:24](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/ExternalLoginFlow.d.ts#L24)

Return false for unrelated action ids. For the configured login action, start
external login and refresh its page bridge afterward; a repeated action while
login is pending is treated as handled without opening another browser. Login
failures propagate and always clear the pending flag.

#### Parameters

##### action

`string`

#### Returns

`Promise`\<`boolean`\>

***

### refresh()

> **refresh**(): `Promise`\<`void`\>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/ExternalLoginFlow.d.ts:30](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/ExternalLoginFlow.d.ts#L30)

Reapply the registered login-button bridge to the current document. The flow
must still be registered; do not call after disposal. Uses the page pipeline’s
refresh error semantics.

#### Returns

`Promise`\<`void`\>
