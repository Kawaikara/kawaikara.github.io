---
title: "VideoHeaderProps"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Video/VideoHeader.tsx:7"
displayPath: "Renderer/View/Video/VideoHeader/InternalDeclarations"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Video/VideoHeader/InternalDeclarations/type-aliases/VideoHeaderProps.md"
symbolKind: "Type Alias"
---
> **VideoHeaderProps** = `Pick`\<`ReturnType`\<*typeof* [`useVideoChrome`](/api/staging/3.0.0/app/Renderer/View/Video/Hooks/useVideoChrome/functions/useVideoChrome/)\>, `"revealVideoChrome"`\> & `Pick`\<`ReturnType`\<*typeof* [`useVideoState`](/api/staging/3.0.0/app/Renderer/View/Video/Hooks/useVideoState/functions/useVideoState/)\>, `"playerState"` \| `"backend"` \| `"setRequestedDirectory"` \| `"lastBrowseDirectory"` \| `"setSourcePanelOpen"` \| `"setHlsPanelOpen"`\> & `object`

Defined in: [src/Renderer/View/Video/VideoHeader.tsx:7](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Video/VideoHeader.tsx#L7)

Inputs for the VideoHeader section.

## Type Declaration

### hasTimeline

> `readonly` **hasTimeline**: `boolean`

The hasTimeline value for this section.

### labels

> `readonly` **labels**: [`VideoMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/VideoMessages/)

The labels value for this section.

### source

> `readonly` **source**: `NonNullable`\<`ReturnType`\<*typeof* [`useVideoState`](/api/staging/3.0.0/app/Renderer/View/Video/Hooks/useVideoState/functions/useVideoState/)\>\[`"source"`\]\>

The source value for this section.
