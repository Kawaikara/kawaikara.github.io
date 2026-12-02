---
title: "runVideoEffectWorker()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Serializable dedicated-worker entry. Bundle code stays compressed until inside this worker."
displayPath: "Main/Inject/VideoEffectWorker"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Inject/VideoEffectWorker/functions/runVideoEffectWorker.md"
symbolKind: "Function"
---
> **runVideoEffectWorker**(`load`): `void`

Defined in: [src/Main/Inject/VideoEffectWorker.ts:2](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Inject/VideoEffectWorker.ts#L2)

Serializable dedicated-worker entry. Bundle code stays compressed until inside this worker.

## Parameters

### load

(`url`) => `Promise`\<\{ `default`: (`video`, `canvas`, `options`) => `Promise`\<\{ `dispose`: `void` \| `Promise`\<`void`\>; `render`: `Promise`\<`void`\>; \}\>; \}\>

## Returns

`void`
