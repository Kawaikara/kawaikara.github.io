---
title: "VideoEffectsAPI"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "App checks technical support and owns quiet fallback and lifecycle, not content kinds."
displayPath: "Main/Functional/Bundle/BundleRuntime/InternalDeclarations"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/VideoEffectsAPI.md"
symbolKind: "Interface"
---
Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/VideoEffects.d.ts:26](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/VideoEffects.d.ts#L26)

App checks technical support and owns quiet fallback and lifecycle, not content kinds.

## Methods

### register()

> **register**(`descriptor`): [`Disposable`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/Disposable/)

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/VideoEffects.d.ts:28](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/VideoEffects.d.ts#L28)

Registration is revocable. Unsupported/failed execution keeps original playback and logs a diagnostic.

#### Parameters

##### descriptor

[`VideoEffectDescriptor`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/VideoEffectDescriptor/)

#### Returns

[`Disposable`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/Disposable/)
