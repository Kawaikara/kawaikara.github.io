---
title: "VideoRequestsOptions"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Video/Hooks/useVideoRequests.ts:13"
displayPath: "Renderer/View/Video/Hooks/useVideoRequests/InternalDeclarations"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Video/Hooks/useVideoRequests/InternalDeclarations/type-aliases/VideoRequestsOptions.md"
symbolKind: "Type Alias"
---
> **VideoRequestsOptions** = `Pick`\<`ReturnType`\<*typeof* [`useVideoState`](/api/staging/3.0.0/app/Renderer/View/Video/Hooks/useVideoState/functions/useVideoState/)\>, `"setSourcePanelOpen"` \| `"setRequestedDirectory"` \| `"setLastBrowseDirectory"` \| `"setHlsPanelOpen"` \| `"setError"` \| `"sourceRef"` \| `"setSource"` \| `"setSourceRevision"` \| `"setLoading"` \| `"labelsRef"` \| `"setInitialRequestResolved"` \| `"pendingVolumePersistRef"` \| `"volumeRef"` \| `"setPreferences"` \| `"setLocalization"`\> & `object`

Defined in: [src/Renderer/View/Video/Hooks/useVideoRequests.ts:13](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Video/Hooks/useVideoRequests.ts#L13)

Inputs used by useVideoRequests.

## Type Declaration

### localizationReady

> `readonly` **localizationReady**: `boolean`

The localizationReady value for this section.
