---
title: "SiteAddressOpenResult"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Defines the site address open result type."
displayPath: "Common/IPC"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Common/IPC/type-aliases/SiteAddressOpenResult.md"
symbolKind: "Type Alias"
---
> **SiteAddressOpenResult** = \{ `siteId`: `string`; `status`: `"opened"`; \} \| \{ `status`: `"unsupported"`; \}

Defined in: [src/Common/IPC.ts:819](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L819)

Defines the site address open result type.

## Union Members

### Type Literal

\{ `siteId`: `string`; `status`: `"opened"`; \}

#### siteId

> `readonly` **siteId**: `string`

The site ID value.

#### status

> `readonly` **status**: `"opened"`

The status value.

### Type Literal

\{ `status`: `"unsupported"`; \}

#### status

> `readonly` **status**: `"unsupported"`

The status value.
