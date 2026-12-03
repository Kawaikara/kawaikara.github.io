---
title: "resolveShortFormVideoCommand()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · ShortFormVideo"
description: "Map one of the four standard short-video action ids to previous, next, announce or ban. Unknown action ids return undefined so other action handlers can continue."
displayPath: "ShortFormVideo"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/ShortFormVideo/functions/resolveShortFormVideoCommand.md"
symbolKind: "Function"
---
> **resolveShortFormVideoCommand**(`action`): [`ShortFormVideoCommand`](/api/staging/3.0.0/site-api/ShortFormVideo/type-aliases/ShortFormVideoCommand/) \| `undefined`

Defined in: [packages/site-api/src/ShortFormVideo.ts:76](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ShortFormVideo.ts#L76)

Map one of the four standard short-video action ids to previous, next, announce
or ban. Unknown action ids return undefined so other action handlers can
continue.

## Parameters

### action

`string`

## Returns

[`ShortFormVideoCommand`](/api/staging/3.0.0/site-api/ShortFormVideo/type-aliases/ShortFormVideoCommand/) \| `undefined`
