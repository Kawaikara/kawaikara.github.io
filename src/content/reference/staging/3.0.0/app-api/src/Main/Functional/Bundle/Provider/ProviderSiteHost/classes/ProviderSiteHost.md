---
title: "ProviderSiteHost"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Owns site state and lifecycle independently of application composition."
displayPath: "Main/Functional/Bundle/Provider/ProviderSiteHost"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Bundle/Provider/ProviderSiteHost/classes/ProviderSiteHost.md"
symbolKind: "Class"
---
Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:144](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L144)

Owns site state and lifecycle independently of application composition.

## Constructors

### Constructor

> **new ProviderSiteHost**(`host`, `logging`, `externalBrowser`): `ProviderSiteHost`

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:148](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L148)

Connects only the capabilities used by this owner.

#### Parameters

##### host

[`ProviderSiteHostHost`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/ProviderSiteHost/interfaces/ProviderSiteHostHost/)

Cross-feature capabilities.

##### logging

[`LoggingManager`](/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/)

Renderer logging service.

##### externalBrowser

[`ExternalBrowserManager`](/api/staging/3.0.0/app/Main/Manager/ExternalBrowserManager/classes/ExternalBrowserManager/)

#### Returns

`ProviderSiteHost`

## Properties

### configuredSiteSessions

> `readonly` **configuredSiteSessions**: `WeakSet`\<`Session`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakSet"><code>WeakSet&lt;Session&gt;</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:173](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L173)

The configured site sessions value.

### externalBrowser

> `readonly` **externalBrowser**: [`ExternalBrowserManager`](/api/staging/3.0.0/app/Main/Manager/ExternalBrowserManager/classes/ExternalBrowserManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/ExternalBrowserManager/classes/ExternalBrowserManager/"><code>ExternalBrowserManager</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:158](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L158)

The external browser value.

***

### externalLoginGeneration

> **externalLoginGeneration**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `0`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:179](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L179)

The external login generation value.

***

### host

> `private` `readonly` **host**: [`ProviderSiteHostHost`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/ProviderSiteHost/interfaces/ProviderSiteHostHost/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/ProviderSiteHost/interfaces/ProviderSiteHostHost/"><code>ProviderSiteHostHost</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:149](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L149)

Cross-feature capabilities.

***

### logger

> `private` `readonly` **logger**: `LogFunctions`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>LogFunctions</code></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:146](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L146)

Feature logger.

***

### logging

> `private` `readonly` **logging**: [`LoggingManager`](/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/"><code>LoggingManager</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:150](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L150)

Renderer logging service.

***

### navigationGuard?

> `optional` **navigationGuard?**: (`url`) => `boolean`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>(url) =&gt; boolean</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:188](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L188)

Callback used to handle navigation guard.

#### Parameters

##### url

`string`

#### Returns

`boolean`

***

### newWindowPolicyResolver?

> `optional` **newWindowPolicyResolver?**: (`url`) => [`NewWindowPolicy`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/NewWindowPolicy/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/NewWindowPolicy/"><code>(url) =&gt; NewWindowPolicy</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:182](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L182)

Callback used to handle new window policy resolver.

#### Parameters

##### url

`string`

#### Returns

[`NewWindowPolicy`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/NewWindowPolicy/)

***

### requestHeadersTransformer?

> `optional` **requestHeadersTransformer?**: (`details`) => [`SiteRequestHeaders`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/SiteRequestHeaders/) \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/SiteRequestHeaders/"><code>(details) =&gt; SiteRequestHeaders | undefined</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:191](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L191)

Callback used to handle request headers transformer.

#### Parameters

##### details

[`SiteRequestDetails`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteRequestDetails/)

#### Returns

[`SiteRequestHeaders`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/SiteRequestHeaders/) \| `undefined`

***

### requestTransformer?

> `optional` **requestTransformer?**: (`details`) => [`SiteRequestRedirect`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteRequestRedirect/) \| `undefined`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteRequestRedirect/"><code>(details) =&gt; SiteRequestRedirect | undefined</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:196](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L196)

Callback used to handle request transformer.

#### Parameters

##### details

[`SiteRequestDetails`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteRequestDetails/)

#### Returns

[`SiteRequestRedirect`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteRequestRedirect/) \| `undefined`

***

### retiredSiteWebContentsIds

> `readonly` **retiredSiteWebContentsIds**: `Set`\<`number`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set"><code>Set&lt;number&gt;</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:176](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L176)

Reject late requests from retired views without excluding a popup's first request.

***

### siteActionHandler?

> `optional` **siteActionHandler?**: (`action`) => `Promise`\<`boolean`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>(action) =&gt; Promise&lt;boolean&gt;</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:185](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L185)

Callback used to handle site action handler.

#### Parameters

##### action

`string`

#### Returns

`Promise`\<`boolean`\>

***

### siteBrowserIdentity?

> `optional` **siteBrowserIdentity?**: [`object`](https://www.typescriptlang.org/docs/handbook/2/functions.html#object)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>object</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:201](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L201)

The site browser identity value.

#### clientHints?

> `readonly` `optional` **clientHints?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

The client hints value.

#### overrides

> `readonly` **overrides**: `ReadonlyMap`\<`string`, `string`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>ReadonlyMap&lt;string, string&gt;</code></a></span>

Snapshot of literal overrides for the active Provider.

#### requestHosts?

> `readonly` `optional` **requestHosts?**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

The request hosts value.

#### userAgent?

> `readonly` `optional` **userAgent?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

The user agent value.

***

### sitePopupWindows

> `readonly` **sitePopupWindows**: `Set`\<`BrowserWindow`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set"><code>Set&lt;BrowserWindow&gt;</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:161](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L161)

The site popup Windows value.

***

### siteView?

> `optional` **siteView?**: `WebContentsView`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>WebContentsView</code></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:164](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L164)

The site view value.

***

### siteViewAttached

> **siteViewAttached**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `false`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:170](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L170)

The site view attached value.

***

### siteViewSiteId?

> `optional` **siteViewSiteId?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:167](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L167)

Provider identity associated with the currently attached native view.

## Methods

### activateSiteView()

> **activateSiteView**(`runtime`): `Promise`\<\{ `siteSession`: `Session`; `webContents`: `WebContents`; \}\>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:415](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L415)

Performs the activate site view operation.

#### Parameters

##### runtime

[`SiteRuntimeProfile`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/SiteRuntimeProfile/)

#### Returns

`Promise`\<\{ `siteSession`: `Session`; `webContents`: `WebContents`; \}\>

***

### attachSiteWebContents()

> **attachSiteWebContents**(`webContents`, `siteSession`): `void`

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:487](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L487)

Attaches the site web contents.

#### Parameters

##### webContents

`WebContents`

##### siteSession

`Session`

#### Returns

`void`

***

### cancelExternalLogin()

> **cancelExternalLogin**(`waitForCleanup?`): `Promise`\<`void`\>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:920](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L920)

Determines whether the cel external login condition applies.

#### Parameters

##### waitForCleanup?

`boolean` = `true`

#### Returns

`Promise`\<`void`\>

***

### canNavigateHistory()

> **canNavigateHistory**(`offset`): `boolean`

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:401](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L401)

Determines whether a history offset remains inside the active site.

#### Parameters

##### offset

`-1` \| `1`

#### Returns

`boolean`

***

### closeSitePopups()

> **closeSitePopups**(): `void`

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:941](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L941)

Closes the site popups.

#### Returns

`void`

***

### configureSiteSession()

> **configureSiteSession**(`siteSession`): `void`

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:582](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L582)

Performs the configure site session operation.

#### Parameters

##### siteSession

`Session`

#### Returns

`void`

***

### createSiteContext()

> **createSiteContext**(`runtime`, `permissions`): `Promise`\<[`SiteContext`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteContext/)\>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:289](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L289)

Creates the site context.

#### Parameters

##### runtime

[`SiteRuntimeProfile`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/SiteRuntimeProfile/)

##### permissions

`ReadonlySet`\<`string`\>

#### Returns

`Promise`\<[`SiteContext`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteContext/)\>

***

### createSiteViewer()

> **createSiteViewer**(`webContents`, `permissions`): [`SiteViewer`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteViewer/)

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:735](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L735)

Creates the site viewer.

#### Parameters

##### webContents

`WebContents`

##### permissions

`ReadonlySet`\<`string`\>

#### Returns

[`SiteViewer`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteViewer/)

***

### destroySiteView()

> **destroySiteView**(): `void`

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:681](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L681)

Performs the destroy site view operation.

#### Returns

`void`

***

### dispatchSiteAction()

> **dispatchSiteAction**(`action`): `void`

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:266](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L266)

Performs the dispatch site action operation.

#### Parameters

##### action

`string`

#### Returns

`void`

***

### getCurrentSiteAddress()

> **getCurrentSiteAddress**(): `string`

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:254](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L254)

Returns the current site address.

#### Returns

`string`

***

### getNavigationState()

> **getNavigationState**(): [`SiteNavigationState`](/api/staging/3.0.0/app/Common/IPC/interfaces/SiteNavigationState/)

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:391](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L391)

Returns the active site's bounded navigation state.

#### Returns

[`SiteNavigationState`](/api/staging/3.0.0/app/Common/IPC/interfaces/SiteNavigationState/)

***

### goBack()

> **goBack**(): `boolean`

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:373](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L373)

Performs the go back operation.

#### Returns

`boolean`

***

### goForward()

> **goForward**(): `boolean`

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:382](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L382)

Performs the go forward operation.

#### Returns

`boolean`

***

### installRemoteThemeBridge()

> **installRemoteThemeBridge**(`webContents`): `void`

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:569](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L569)

Installs the remote theme bridge.

#### Parameters

##### webContents

`WebContents`

#### Returns

`void`

***

### isActiveSiteRequest()

> **isActiveSiteRequest**(`siteSession`, `webContentsId`): `boolean`

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:659](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L659)

Retired views/profiles cannot inherit the successor's request policy or UA.

#### Parameters

##### siteSession

`Session`

##### webContentsId

`number` \| `undefined`

#### Returns

`boolean`

***

### parseSiteAction()

> **parseSiteAction**(`url`): `string` \| `undefined`

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:951](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L951)

Parses the site action.

#### Parameters

##### url

`string`

#### Returns

`string` \| `undefined`

***

### prepareViewerTransition()

> **prepareViewerTransition**(`webContents`): `Promise`\<`void`\>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:850](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L850)

Prepares the viewer transition.

#### Parameters

##### webContents

`WebContents`

#### Returns

`Promise`\<`void`\>

***

### requireCurrentSiteContext()

> **requireCurrentSiteContext**(`webContents`): `void`

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:724](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L724)

A captured outgoing capability must never operate on successor-owned state.

#### Parameters

##### webContents

`WebContents`

#### Returns

`void`

***

### requireSiteView()

> **requireSiteView**(): `WebContentsView`

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:975](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L975)

Performs the require site view operation.

#### Returns

`WebContentsView`

***

### requireSiteWebContents()

> **requireSiteWebContents**(): `WebContents`

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:970](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L970)

Performs the require site web contents operation.

#### Returns

`WebContents`

***

### runExternalLogin()

> **runExternalLogin**(`options`, `webContents`, `targetSession`, `viewer`): `Promise`\<[`ExternalLoginResult`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ExternalLoginResult/)\>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:859](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L859)

Runs the external login.

#### Parameters

##### options

[`ExternalLoginOptions`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalLoginOptions/)

##### webContents

`WebContents`

##### targetSession

`Session`

##### viewer

[`SiteViewer`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteViewer/)

#### Returns

`Promise`\<[`ExternalLoginResult`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ExternalLoginResult/)\>

***

### setSiteHandlers()

> **setSiteHandlers**(`handlers`): `void`

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:213](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L213)

Sets the site handlers.

#### Parameters

##### handlers

###### allowNavigation

###### allowPictureInPicture

###### createPictureInPictureSubtitleController

###### getPictureInPictureContentOverlaySelectors

###### handleAction

###### resolveNewWindowPolicy

###### transformRequest

###### transformRequestHeaders

#### Returns

`void`

***

### syncSiteViewBounds()

> **syncSiteViewBounds**(): `void`

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:927](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L927)

Performs the sync site view bounds operation.

#### Returns

`void`

***

### useSiteBrowserIdentity()

> **useSiteBrowserIdentity**(`webContents`, `options`): [`Disposable`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/Disposable/)

Defined in: [src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts:780](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/ProviderSiteHost.ts#L780)

Performs the use site browser identity operation.

#### Parameters

##### webContents

`WebContents`

##### options

[`SiteBrowserIdentityOptions`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteBrowserIdentityOptions/)

#### Returns

[`Disposable`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/Disposable/)
