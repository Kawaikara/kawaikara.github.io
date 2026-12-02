---
title: "VideoEffectsAPI"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · VideoEffects"
description: "App checks technical support and owns quiet fallback and lifecycle, not content kinds."
displayPath: "VideoEffects"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/VideoEffects/interfaces/VideoEffectsAPI.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/VideoEffects.ts:32](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/VideoEffects.ts#L32)

App checks technical support and owns quiet fallback and lifecycle, not content kinds.

## Methods

### register()

> **register**(`descriptor`): [`Disposable`](/api/staging/3.0.0/site-api/Disposable/interfaces/Disposable/)

Defined in: [packages/site-api/src/VideoEffects.ts:34](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/VideoEffects.ts#L34)

Registration is revocable. Unsupported/failed execution keeps original playback and logs a diagnostic.

#### Parameters

##### descriptor

[`VideoEffectDescriptor`](/api/staging/3.0.0/site-api/VideoEffects/interfaces/VideoEffectDescriptor/)

#### Returns

[`Disposable`](/api/staging/3.0.0/site-api/Disposable/interfaces/Disposable/)
