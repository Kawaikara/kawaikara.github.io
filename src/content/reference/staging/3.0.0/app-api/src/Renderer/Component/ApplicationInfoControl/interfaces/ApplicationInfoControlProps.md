---
title: "ApplicationInfoControlProps"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Describes the log metadata control props contract."
displayPath: "Renderer/Component/ApplicationInfoControl"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Renderer/Component/ApplicationInfoControl/interfaces/ApplicationInfoControlProps.md"
symbolKind: "Interface"
---
Defined in: [src/Renderer/Component/ApplicationInfoControl.tsx:19](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/Component/ApplicationInfoControl.tsx#L19)

Describes the log metadata control props contract.

## Properties

### label?

> `readonly` `optional` **label?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Renderer/Component/ApplicationInfoControl.tsx:27](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/Component/ApplicationInfoControl.tsx#L27)

Optional context-specific trigger label.

### locale

> `readonly` **locale**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Renderer/Component/ApplicationInfoControl.tsx:25](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/Component/ApplicationInfoControl.tsx#L25)

The resolved locale value.

***

### messages

> `readonly` **messages**: [`LogViewerMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/LogViewerMessages/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/LogViewerMessages/"><code>LogViewerMessages</code></a></span>

Defined in: [src/Renderer/Component/ApplicationInfoControl.tsx:23](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/Component/ApplicationInfoControl.tsx#L23)

The localized messages value.

***

### metadata?

> `readonly` `optional` **metadata?**: [`ApplicationLogMetadata`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogMetadata/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogMetadata/"><code>ApplicationLogMetadata</code></a></span>

Defined in: [src/Renderer/Component/ApplicationInfoControl.tsx:21](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/Component/ApplicationInfoControl.tsx#L21)

The validated metadata value.
