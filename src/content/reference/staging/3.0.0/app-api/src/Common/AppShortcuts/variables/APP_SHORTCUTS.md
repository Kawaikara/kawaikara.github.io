---
title: "APP_SHORTCUTS"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "App-owned shortcuts live in src; site-owned defaults live in @site metadata."
displayPath: "Common/AppShortcuts"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Common/AppShortcuts/variables/APP_SHORTCUTS.md"
symbolKind: "Variable"
---
> `const` **APP\_SHORTCUTS**: readonly \[\{ `defaultKey`: `"Tab"`; `id`: `"app.toggle-menu"`; \}, \{ `defaultKey`: `"Alt+Enter"`; `id`: `"app.toggle-fullscreen"`; \}, \{ `defaultKey`: `"CommandOrControl+,"`; `id`: `"app.open-preferences"`; \}, \{ `defaultKey`: `"CommandOrControl+Shift+L"`; `id`: `"app.toggle-always-on-top"`; \}, \{ `defaultKey`: `"CommandOrControl+Shift+P"`; `id`: `"app.toggle-picture-in-picture"`; \}, \{ `defaultKey`: `"CommandOrControl+R"`; `id`: `"app.reload-site"`; \}, \{ `defaultKey`: `"Alt+Left"`; `id`: `"app.go-back"`; \}, \{ `defaultKey`: `"Alt+Right"`; `id`: `"app.go-forward"`; \}\]

Defined in: [src/Common/AppShortcuts.ts:10](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/AppShortcuts.ts#L10)

App-owned shortcuts live in src; site-owned defaults live in `@site` metadata.
