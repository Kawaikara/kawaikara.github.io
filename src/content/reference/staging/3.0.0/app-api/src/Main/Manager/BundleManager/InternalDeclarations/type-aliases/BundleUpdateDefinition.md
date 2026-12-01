---
title: "BundleUpdateDefinition"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Defined in: ../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:56"
displayPath: "Main/Manager/BundleManager/InternalDeclarations"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Main/Manager/BundleManager/InternalDeclarations/type-aliases/BundleUpdateDefinition.md"
symbolKind: "Type Alias"
---
> **BundleUpdateDefinition** = \{ `type`: `"archive"`; `url`: `string`; \} \| \{ `resolve`: [`BundleUpdateResolver`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/BundleUpdateResolver/); `type`: `"resolver"`; \}

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:56](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L56)

Validated runtime form of Bundle update metadata.

## Union Members

### Type Literal

\{ `type`: `"archive"`; `url`: `string`; \}

#### type

> `readonly` **type**: `"archive"`

The type value.

#### url

> `readonly` **url**: `string`

The URL value.

### Type Literal

\{ `resolve`: [`BundleUpdateResolver`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/BundleUpdateResolver/); `type`: `"resolver"`; \}

#### resolve

> `readonly` **resolve**: [`BundleUpdateResolver`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/BundleUpdateResolver/)

The resolve value.

#### type

> `readonly` **type**: `"resolver"`

The type value.
