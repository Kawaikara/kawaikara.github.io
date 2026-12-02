---
title: "readShortFormVideoAutoAdvance()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · ShortFormVideo"
description: "Read the standard auto-advance setting when it is boolean; otherwise return defaultValue, which defaults to true. Does not persist a preference or change playback."
displayPath: "ShortFormVideo"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/ShortFormVideo/functions/readShortFormVideoAutoAdvance.md"
symbolKind: "Function"
---
> **readShortFormVideoAutoAdvance**(`settings`, `defaultValue?`): `boolean`

Defined in: [packages/site-api/src/ShortFormVideo.ts:92](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ShortFormVideo.ts#L92)

Read the standard auto-advance setting when it is boolean; otherwise return
defaultValue, which defaults to true. Does not persist a preference or change
playback.

## Parameters

### settings

[`ProviderSettings`](/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderSettings/)

### defaultValue?

`boolean` = `true`

## Returns

`boolean`
