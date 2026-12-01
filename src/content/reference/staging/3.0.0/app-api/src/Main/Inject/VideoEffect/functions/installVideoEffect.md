---
title: "installVideoEffect()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Defined in: src/Main/Inject/VideoEffect.ts:2"
displayPath: "Main/Inject/VideoEffect"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Main/Inject/VideoEffect/functions/installVideoEffect.md"
symbolKind: "Function"
---
> **installVideoEffect**(`id`, `resolveVideo`, `create`): `void`

Defined in: [src/Main/Inject/VideoEffect.ts:2](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/Inject/VideoEffect.ts#L2)

Serializable page-world host. No site names, routes, or content classification belong here.

## Parameters

### id

`string`

### resolveVideo

() => `HTMLVideoElement` \| `null`

### create

(`video`, `canvas`, `signal`) => `Promise`\<\{ `dispose`: `void` \| `Promise`\<`void`\>; `render`: `Promise`\<`void`\>; \}\>

## Returns

`void`
