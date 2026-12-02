---
title: "LogViewerHostState"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Native presentation of the single retained log renderer."
displayPath: "Common/LogViewer"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Common/LogViewer/interfaces/LogViewerHostState.md"
symbolKind: "Interface"
---
Defined in: [src/Common/LogViewer.ts:4](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/LogViewer.ts#L4)

Native presentation of the single retained log renderer.

## Properties

### detached

> `readonly` **detached**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Common/LogViewer.ts:8](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/LogViewer.ts#L8)

Whether its host is a separate frameless window.

### locale

> `readonly` **locale**: [`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/"><code>AppLocale</code></a></span>

Defined in: [src/Common/LogViewer.ts:12](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/LogViewer.ts#L12)

Locale preference; Main resolves the actual catalog.

***

### theme

> `readonly` **theme**: [`AppTheme`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppTheme/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/AppTheme/"><code>AppTheme</code></a></span>

Defined in: [src/Common/LogViewer.ts:10](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/LogViewer.ts#L10)

Theme resolved by Main, including an unsaved preference preview.

***

### visible?

> `readonly` `optional` **visible?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Common/LogViewer.ts:6](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/LogViewer.ts#L6)

False while a retained shell is closed; suspend data polling and release document state.
