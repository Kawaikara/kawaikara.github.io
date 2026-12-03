---
title: "createMpvViewHost()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Adapts a Video view to electron-mpv-video 0.1.1's BrowserWindow-only host interface. That package uses the host's WebContents, destroyed state, and closed event; the playback renderer and libmpv remain unmodified."
displayPath: "Main/Functional/Video/MpvViewHost"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Video/MpvViewHost/functions/createMpvViewHost.md"
symbolKind: "Function"
---
> **createMpvViewHost**(`view`): `BrowserWindow`

Defined in: [src/Main/Functional/Video/MpvViewHost.ts:9](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/MpvViewHost.ts#L9)

Adapts a Video view to electron-mpv-video 0.1.1's BrowserWindow-only host
interface. That package uses the host's WebContents, destroyed state, and
closed event; the playback renderer and libmpv remain unmodified.

## Parameters

### view

`WebContentsView`

## Returns

`BrowserWindow`
