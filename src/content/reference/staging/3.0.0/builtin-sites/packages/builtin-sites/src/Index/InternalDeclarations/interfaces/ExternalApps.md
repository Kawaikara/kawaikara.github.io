---
title: "ExternalApps"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Built-in Sites · Index"
description: "Narrow Provider-facing facade, with no registration, installer or executable authority."
displayPath: "Index/InternalDeclarations"
section: "builtin-sites"
sourceRef: "e8b28d4"
sourcePath: "packages/builtin-sites/src/Index/InternalDeclarations/interfaces/ExternalApps.md"
symbolKind: "Interface"
---
Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/ExternalApps.d.ts:74](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/ExternalApps.d.ts#L74)

Narrow Provider-facing facade, with no registration, installer or executable authority.

## Methods

### find()

> **find**(`appId`): `Promise`\<[`ExternalAppInfo`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ExternalAppInfo/) \| `undefined`\>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/ExternalApps.d.ts:81](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/ExternalApps.d.ts#L81)

Discovers an application again on every call.

#### Parameters

##### appId

`string`

Stable application identity.

#### Returns

`Promise`\<[`ExternalAppInfo`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ExternalAppInfo/) \| `undefined`\>

Public metadata, or undefined when unknown or not currently installed.

#### Throws

If discovery fails unexpectedly.

### request()

> **request**(`appId`, `request`): `Promise`\<[`ExternalAppResult`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/ExternalAppResult/)\>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/ExternalApps.d.ts:89](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/ExternalApps.d.ts#L89)

Revalidates availability and dispatches a versioned adapter action.

#### Parameters

##### appId

`string`

Application selected by the Provider.

##### request

[`ExternalAppRequest`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ExternalAppRequest/)

Adapter-owned action identity and optional parameters.

#### Returns

`Promise`\<[`ExternalAppResult`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/ExternalAppResult/)\>

Handoff result; missing apps and disabled actions are ordinary failures.

#### Throws

If the adapter fails to discover or launch the application.
