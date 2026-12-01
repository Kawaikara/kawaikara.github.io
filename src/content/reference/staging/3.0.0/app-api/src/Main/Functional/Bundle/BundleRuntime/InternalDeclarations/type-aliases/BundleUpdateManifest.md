---
title: "BundleUpdateManifest"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Defined in: ../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:44"
displayPath: "Main/Functional/Bundle/BundleRuntime/InternalDeclarations"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/BundleUpdateManifest.md"
symbolKind: "Type Alias"
---
> **BundleUpdateManifest** = \{ `type`: `"archive"`; `url`: `string`; \} \| \{ `main`: `string`; `type`: `"resolver"`; \}

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:44](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L44)

Update metadata stored in the top-level Bundle manifest.

## Union Members

### Type Literal

\{ `type`: `"archive"`; `url`: `string`; \}

#### type

> `readonly` **type**: `"archive"`

The type value.

#### url

> `readonly` **url**: `string`

Credential-free HTTPS URL returning a ZIP-compatible .kawai archive.

### Type Literal

\{ `main`: `string`; `type`: `"resolver"`; \}

#### main

> `readonly` **main**: `string`

Compiled CommonJS resolver entry relative to the Bundle root.

#### type

> `readonly` **type**: `"resolver"`

The type value.
