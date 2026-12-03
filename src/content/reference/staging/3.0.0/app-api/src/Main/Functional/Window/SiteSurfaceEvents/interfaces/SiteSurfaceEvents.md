---
title: "SiteSurfaceEvents"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Provider policies and state transitions needed by site event adapters."
displayPath: "Main/Functional/Window/SiteSurfaceEvents"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Window/SiteSurfaceEvents/interfaces/SiteSurfaceEvents.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Window/SiteSurfaceEvents.ts:7](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/SiteSurfaceEvents.ts#L7)

Provider policies and state transitions needed by site event adapters.

## Properties

### logger

> **logger**: `Pick`\<[`SiteLogger`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteLogger/), `"debug"` \| `"warn"` \| `"error"`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteLogger/"><code>Pick&lt;SiteLogger, &quot;debug&quot; | &quot;warn&quot; | &quot;error&quot;&gt;</code></a></span>

Defined in: [src/Main/Functional/Window/SiteSurfaceEvents.ts:39](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/SiteSurfaceEvents.ts#L39)

Reports load failures and policy decisions.

## Methods

### allowNavigation()

> **allowNavigation**(`url`): `boolean`

Defined in: [src/Main/Functional/Window/SiteSurfaceEvents.ts:23](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/SiteSurfaceEvents.ts#L23)

Evaluates the currently configured Provider navigation policy.

#### Parameters

##### url

`string`

#### Returns

`boolean`

### applyTheme()

> **applyTheme**(`contents`): `void`

Defined in: [src/Main/Functional/Window/SiteSurfaceEvents.ts:15](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/SiteSurfaceEvents.ts#L15)

Applies the current application theme to site and popup documents.

#### Parameters

##### contents

`WebContents`

#### Returns

`void`

***

### clearEditing()

> **clearEditing**(): `void`

Defined in: [src/Main/Functional/Window/SiteSurfaceEvents.ts:29](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/SiteSurfaceEvents.ts#L29)

Clears transient editor focus state.

#### Returns

`void`

***

### devToolsChanged()

> **devToolsChanged**(`open`): `void`

Defined in: [src/Main/Functional/Window/SiteSurfaceEvents.ts:33](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/SiteSurfaceEvents.ts#L33)

Tracks and configures developer tools.

#### Parameters

##### open

`boolean`

#### Returns

`void`

***

### dispatchAction()

> **dispatchAction**(`action`): `void`

Defined in: [src/Main/Functional/Window/SiteSurfaceEvents.ts:21](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/SiteSurfaceEvents.ts#L21)

Dispatches a Provider action to the configured handler.

#### Parameters

##### action

`string`

#### Returns

`void`

***

### getViewer()

> **getViewer**(): `BrowserWindow` \| `undefined`

Defined in: [src/Main/Functional/Window/SiteSurfaceEvents.ts:11](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/SiteSurfaceEvents.ts#L11)

Resolves the native parent for a permitted popup.

#### Returns

`BrowserWindow` \| `undefined`

***

### isCurrent()

> **isCurrent**(): `boolean`

Defined in: [src/Main/Functional/Window/SiteSurfaceEvents.ts:9](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/SiteSurfaceEvents.ts#L9)

Prevents inactive retained sites from issuing application actions.

#### Returns

`boolean`

***

### navigated()

> **navigated**(`url`): `void`

Defined in: [src/Main/Functional/Window/SiteSurfaceEvents.ts:27](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/SiteSurfaceEvents.ts#L27)

Applies PiP policy to committed main-frame navigation.

#### Parameters

##### url

`string`

#### Returns

`void`

***

### parseAction()

> **parseAction**(`url`): `string` \| `undefined`

Defined in: [src/Main/Functional/Window/SiteSurfaceEvents.ts:19](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/SiteSurfaceEvents.ts#L19)

Parses only the application-owned Provider action scheme.

#### Parameters

##### url

`string`

#### Returns

`string` \| `undefined`

***

### popupClosed()

> **popupClosed**(`popup`): `void`

Defined in: [src/Main/Functional/Window/SiteSurfaceEvents.ts:37](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/SiteSurfaceEvents.ts#L37)

Removes a closed popup from application state.

#### Parameters

##### popup

`BrowserWindow`

#### Returns

`void`

***

### popupOpened()

> **popupOpened**(`popup`): `void`

Defined in: [src/Main/Functional/Window/SiteSurfaceEvents.ts:35](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/SiteSurfaceEvents.ts#L35)

Tracks native popups for application shutdown.

#### Parameters

##### popup

`BrowserWindow`

#### Returns

`void`

***

### ready()

> **ready**(): `void`

Defined in: [src/Main/Functional/Window/SiteSurfaceEvents.ts:13](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/SiteSurfaceEvents.ts#L13)

Reveals the active site once its document is ready.

#### Returns

`void`

***

### refreshSurface()

> **refreshSurface**(`reason`): `void`

Defined in: [src/Main/Functional/Window/SiteSurfaceEvents.ts:17](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/SiteSurfaceEvents.ts#L17)

Refreshes retained compositor geometry without reloading media.

#### Parameters

##### reason

`string`

#### Returns

`void`

***

### resolveWindowPolicy()

> **resolveWindowPolicy**(`url`): [`NewWindowPolicy`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/NewWindowPolicy/)

Defined in: [src/Main/Functional/Window/SiteSurfaceEvents.ts:25](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/SiteSurfaceEvents.ts#L25)

Evaluates the currently configured popup policy.

#### Parameters

##### url

`string`

#### Returns

[`NewWindowPolicy`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/NewWindowPolicy/)

***

### titleChanged()

> **titleChanged**(): `void`

Defined in: [src/Main/Functional/Window/SiteSurfaceEvents.ts:31](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/SiteSurfaceEvents.ts#L31)

Restores the application title instead of a remote document title.

#### Returns

`void`
