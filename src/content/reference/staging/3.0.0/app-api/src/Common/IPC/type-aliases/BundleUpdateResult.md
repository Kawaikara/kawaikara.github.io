---
title: "BundleUpdateResult"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Defines the bundle update result type."
displayPath: "Common/IPC"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Common/IPC/type-aliases/BundleUpdateResult.md"
symbolKind: "Type Alias"
---
> **BundleUpdateResult** = \{ `status`: `"cancelled"`; \} \| \{ `bundle`: [`BundleInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BundleInfo/); `status`: `"updated"`; \}

Defined in: [src/Common/IPC.ts:441](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L441)

Defines the bundle update result type.

## Union Members

### Type Literal

\{ `status`: `"cancelled"`; \}

#### status

> `readonly` **status**: `"cancelled"`

The status value.

### Type Literal

\{ `bundle`: [`BundleInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BundleInfo/); `status`: `"updated"`; \}

#### bundle

> `readonly` **bundle**: [`BundleInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BundleInfo/)

The bundle value.

#### status

> `readonly` **status**: `"updated"`

The status value.
