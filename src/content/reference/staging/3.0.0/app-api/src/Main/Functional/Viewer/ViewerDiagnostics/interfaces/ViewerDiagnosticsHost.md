---
title: "ViewerDiagnosticsHost"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Capabilities used by ViewerDiagnostics; values are resolved from their owner at dispatch time."
displayPath: "Main/Functional/Viewer/ViewerDiagnostics"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Viewer/ViewerDiagnostics/interfaces/ViewerDiagnosticsHost.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Viewer/ViewerDiagnostics.ts:20](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerDiagnostics.ts#L20)

Capabilities used by ViewerDiagnostics; values are resolved from their owner at dispatch time.

## Properties

### appLocale

> `readonly` **appLocale**: [`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/"><code>AppLocale</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerDiagnostics.ts:28](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerDiagnostics.ts#L28)

Reads appLocale from its owner.

### appTheme

> `readonly` **appTheme**: [`AppTheme`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppTheme/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/AppTheme/"><code>AppTheme</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerDiagnostics.ts:26](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerDiagnostics.ts#L26)

Reads appTheme from its owner.

***

### connectWindowInput

> `readonly` **connectWindowInput**: (`contents`, `surface`) => () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(contents, surface) =&gt; () =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerDiagnostics.ts:34](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerDiagnostics.ts#L34)

Requests connectWindowInput from its owner.

#### Parameters

##### contents

`WebContents`

##### surface

[`WindowInputSurface`](/api/staging/3.0.0/app/Main/Functional/Window/WindowInput/type-aliases/WindowInputSurface/)

#### Returns

() => `void`

***

### focusUnderlyingLogViewer

> `readonly` **focusUnderlyingLogViewer**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Main/Functional/Viewer/ViewerDiagnostics.ts:24](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerDiagnostics.ts#L24)

Requests focusUnderlyingLogViewer from its owner.

#### Returns

`void`

***

### getActiveViewerWebContents

> `readonly` **getActiveViewerWebContents**: () => `WebContents` \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>() =&gt; WebContents | undefined</code></span>

Defined in: [src/Main/Functional/Viewer/ViewerDiagnostics.ts:32](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerDiagnostics.ts#L32)

Requests getActiveViewerWebContents from its owner.

#### Returns

`WebContents` \| `undefined`

***

### overlaySurface

> `readonly` **overlaySurface**: `WebContentsView` \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>WebContentsView | undefined</code></span>

Defined in: [src/Main/Functional/Viewer/ViewerDiagnostics.ts:30](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerDiagnostics.ts#L30)

Reads overlaySurface from its owner.

***

### viewerWindow

> `readonly` **viewerWindow**: `BrowserWindow` \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>BrowserWindow | undefined</code></span>

Defined in: [src/Main/Functional/Viewer/ViewerDiagnostics.ts:22](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Viewer/ViewerDiagnostics.ts#L22)

Reads viewerWindow from its owner.
