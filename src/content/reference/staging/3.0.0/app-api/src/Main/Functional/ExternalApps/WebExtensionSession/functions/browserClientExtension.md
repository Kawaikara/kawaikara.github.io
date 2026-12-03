---
title: "browserClientExtension()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Sanitizes optional extension presentation fields without granting authority."
displayPath: "Main/Functional/ExternalApps/WebExtensionSession"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/ExternalApps/WebExtensionSession/functions/browserClientExtension.md"
symbolKind: "Function"
---
> **browserClientExtension**(`value`, `client`): `object`

Defined in: [src/Main/Functional/ExternalApps/WebExtensionSession.ts:66](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/WebExtensionSession.ts#L66)

Sanitizes optional extension presentation fields without granting authority.

## Parameters

### value

`unknown`

### client

`string`

## Returns

### browser

> **browser**: `string`

The browser value.

### browserVersion?

> `optional` **browserVersion?**: `string`

The browser version value.

### connectionMode?

> `optional` **connectionMode?**: `"development"` \| `"production"`

The connection mode value.

### cpu?

> `optional` **cpu?**: `string`

The cpu value.

### development

> **development**: `boolean`

Whether the development option is enabled.

### icon?

> `optional` **icon?**: `string`

The icon value.

### name?

> `optional` **name?**: `string`

The name value.

### os?

> `optional` **os?**: `string`

The OS value.

### osVersion?

> `optional` **osVersion?**: `string`

The OS version value.

### version

> **version**: `string`

The version value.
