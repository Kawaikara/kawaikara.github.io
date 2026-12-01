---
title: "HlsSourcePanelProps"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Video/HlsSourcePanel.tsx:10"
displayPath: "Renderer/View/Video/HlsSourcePanel/InternalDeclarations"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Video/HlsSourcePanel/InternalDeclarations/type-aliases/HlsSourcePanelProps.md"
symbolKind: "Type Alias"
---
> **HlsSourcePanelProps** = `Pick`\<`ReturnType`\<*typeof* [`useVideoChrome`](/api/staging/3.0.0/app/Renderer/View/Video/Hooks/useVideoChrome/functions/useVideoChrome/)\>, `"closeHlsPanel"`\> & `Pick`\<`ReturnType`\<*typeof* [`useVideoState`](/api/staging/3.0.0/app/Renderer/View/Video/Hooks/useVideoState/functions/useVideoState/)\>, `"hlsUrl"` \| `"setHlsUrl"`\> & `object`

Defined in: [src/Renderer/View/Video/HlsSourcePanel.tsx:10](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Video/HlsSourcePanel.tsx#L10)

Inputs for the HlsSourcePanel section.

## Type Declaration

### labels

> `readonly` **labels**: [`VideoMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/VideoMessages/)

The labels value for this section.

### localization

> `readonly` **localization**: `NonNullable`\<`ReturnType`\<*typeof* [`useVideoState`](/api/staging/3.0.0/app/Renderer/View/Video/Hooks/useVideoState/functions/useVideoState/)\>\[`"localization"`\]\>

The localization value for this section.

### openHlsStream

> `readonly` **openHlsStream**: (`event?`) => `void`

The openHlsStream value for this section.

#### Parameters

##### event?

`FormEvent`

#### Returns

`void`
