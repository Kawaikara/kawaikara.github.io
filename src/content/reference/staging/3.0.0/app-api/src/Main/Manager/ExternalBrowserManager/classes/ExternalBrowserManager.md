---
title: "ExternalBrowserManager"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Coordinates external browser behavior."
displayPath: "Main/Manager/ExternalBrowserManager"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Manager/ExternalBrowserManager/classes/ExternalBrowserManager.md"
symbolKind: "Class"
---
Defined in: [src/Main/Manager/ExternalBrowserManager.ts:37](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ExternalBrowserManager.ts#L37)

Coordinates external browser behavior.

## Constructors

### Constructor

> **new ExternalBrowserManager**(): `ExternalBrowserManager`

#### Returns

`ExternalBrowserManager`

## Properties

### activeLogin?

> `private` `optional` **activeLogin?**: [`ActiveExternalLogin`](/api/staging/3.0.0/app/Main/Functional/External/ExternalBrowser/interfaces/ActiveExternalLogin/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/External/ExternalBrowser/interfaces/ActiveExternalLogin/"><code>ActiveExternalLogin</code></a></span>

Defined in: [src/Main/Manager/ExternalBrowserManager.ts:39](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ExternalBrowserManager.ts#L39)

Whether the active login option is enabled.

### browserCleanup?

> `private` `optional` **browserCleanup?**: `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>Promise&lt;void&gt;</code></a></span>

Defined in: [src/Main/Manager/ExternalBrowserManager.ts:41](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ExternalBrowserManager.ts#L41)

The browser cleanup value.

***

### loginCompletion?

> `private` `optional` **loginCompletion?**: `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>Promise&lt;void&gt;</code></a></span>

Defined in: [src/Main/Manager/ExternalBrowserManager.ts:43](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ExternalBrowserManager.ts#L43)

Credential import is atomic with respect to a native site handoff.

***

### removedLegacyBrowserState

> `private` **removedLegacyBrowserState**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `false`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Manager/ExternalBrowserManager.ts:45](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ExternalBrowserManager.ts#L45)

The removed legacy browser state value.

## Methods

### assertRequiredCookies()

> `private` **assertRequiredCookies**(`cookies`, `requiredCookies`): `void`

Defined in: [src/Main/Manager/ExternalBrowserManager.ts:738](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ExternalBrowserManager.ts#L738)

Check essential cookie identity/presence without logging any credential values.

#### Parameters

##### cookies

readonly `Cookie`[]

##### requiredCookies

readonly [`SiteCookieMetadata`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteCookieMetadata/)[]

#### Returns

`void`

***

### autoActivateLoginControl()

> `private` **autoActivateLoginControl**(`page`, `options`): `Promise`\<`void`\>

Defined in: [src/Main/Manager/ExternalBrowserManager.ts:483](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ExternalBrowserManager.ts#L483)

Performs the auto activate login control operation.

#### Parameters

##### page

`Page`

##### options

###### fallbackLabels?

readonly `string`[]

The fallback labels value.

###### selector

`string`

The selector value.

#### Returns

`Promise`\<`void`\>

***

### cancelLogin()

> **cancelLogin**(): `Promise`\<`void`\>

Defined in: [src/Main/Manager/ExternalBrowserManager.ts:118](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ExternalBrowserManager.ts#L118)

Settles authentication without waiting for process/profile cleanup.

#### Returns

`Promise`\<`void`\>

***

### captureSettledCookies()

> `private` **captureSettledCookies**(`browserContext`, `stabilityMs`): `Promise`\<`Cookie`[]\>

Defined in: [src/Main/Manager/ExternalBrowserManager.ts:596](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ExternalBrowserManager.ts#L596)

Performs the capture settled cookies operation.

#### Parameters

##### browserContext

`BrowserContext`

##### stabilityMs

`number`

#### Returns

`Promise`\<`Cookie`[]\>

***

### close()

> **close**(): `Promise`\<`void`\>

Defined in: [src/Main/Manager/ExternalBrowserManager.ts:112](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ExternalBrowserManager.ts#L112)

Closes the operation.

#### Returns

`Promise`\<`void`\>

***

### launchBrowser()

> `private` **launchBrowser**(`profilePath`): `Promise`\<`BrowserContext`\>

Defined in: [src/Main/Manager/ExternalBrowserManager.ts:125](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ExternalBrowserManager.ts#L125)

Performs the launch browser operation.

#### Parameters

##### profilePath

`string`

#### Returns

`Promise`\<`BrowserContext`\>

***

### login()

> **login**(`options`, `targetSession`, `targetWebContents`): `Promise`\<[`ExternalLoginResult`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ExternalLoginResult/)\>

Defined in: [src/Main/Manager/ExternalBrowserManager.ts:48](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ExternalBrowserManager.ts#L48)

Performs the login operation.

#### Parameters

##### options

[`ExternalLoginOptions`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalLoginOptions/)

##### targetSession

`Session`

##### targetWebContents

`WebContents`

#### Returns

`Promise`\<[`ExternalLoginResult`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ExternalLoginResult/)\>

***

### removeLegacyPersistentBrowserState()

> `private` **removeLegacyPersistentBrowserState**(): `Promise`\<`void`\>

Defined in: [src/Main/Manager/ExternalBrowserManager.ts:938](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ExternalBrowserManager.ts#L938)

Removes the legacy persistent browser state.

#### Returns

`Promise`\<`void`\>

***

### replaceSessionLogin()

> `private` **replaceSessionLogin**(`cookies`, `targetSession`, `targetWebContents`, `resetSessionOrigins?`, `replaceSessionCookies?`, `cookieImportMode?`, `requiredCookies?`, `strictCookieSynchronization?`): `Promise`\<`void`\>

Defined in: [src/Main/Manager/ExternalBrowserManager.ts:677](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ExternalBrowserManager.ts#L677)

Replaces the session login.

#### Parameters

##### cookies

`Cookie`[]

##### targetSession

`Session`

##### targetWebContents

`WebContents`

##### resetSessionOrigins?

readonly `string`[]

##### replaceSessionCookies?

`boolean` = `false`

##### cookieImportMode?

`"preserve-source"` \| `"domain-scoped-https"` \| `undefined`

##### requiredCookies?

readonly [`SiteCookieMetadata`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteCookieMetadata/)[] \| `undefined`

##### strictCookieSynchronization?

`boolean` = `false`

#### Returns

`Promise`\<`void`\>

***

### seedBrowserCookies()

> `private` **seedBrowserCookies**(`browserContext`, `targetSession`): `Promise`\<`void`\>

Defined in: [src/Main/Manager/ExternalBrowserManager.ts:637](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ExternalBrowserManager.ts#L637)

Performs the seed browser cookies operation.

#### Parameters

##### browserContext

`BrowserContext`

##### targetSession

`Session`

#### Returns

`Promise`\<`void`\>

***

### syncCookies()

> `private` **syncCookies**(`cookies`, `targetSession`, `targetWebContents`, `cookieImportMode`, `strict?`): `Promise`\<`void`\>

Defined in: [src/Main/Manager/ExternalBrowserManager.ts:548](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ExternalBrowserManager.ts#L548)

Performs the sync cookies operation.

#### Parameters

##### cookies

`Cookie`[]

##### targetSession

`Session`

##### targetWebContents

`WebContents`

##### cookieImportMode

`"preserve-source"` \| `"domain-scoped-https"` \| `undefined`

##### strict?

`boolean` = `false`

#### Returns

`Promise`\<`void`\>

***

### syncPartitionedCookies()

> `private` **syncPartitionedCookies**(`cookies`, `targetWebContents`): `Promise`\<`void`\>

Defined in: [src/Main/Manager/ExternalBrowserManager.ts:897](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ExternalBrowserManager.ts#L897)

Performs the sync partitioned cookies operation.

#### Parameters

##### cookies

`Cookie`[]

##### targetWebContents

`WebContents`

#### Returns

`Promise`\<`void`\>

***

### toBrowserCookie()

> `private` **toBrowserCookie**(`cookie`): `object`

Defined in: [src/Main/Manager/ExternalBrowserManager.ts:863](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ExternalBrowserManager.ts#L863)

Performs the to browser cookie operation.

#### Parameters

##### cookie

`Cookie`

#### Returns

`object`

***

### toElectronCookie()

> `private` **toElectronCookie**(`cookie`, `cookieImportMode`): `CookiesSetDetails`

Defined in: [src/Main/Manager/ExternalBrowserManager.ts:763](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ExternalBrowserManager.ts#L763)

Performs the to Electron cookie operation.

#### Parameters

##### cookie

`Cookie`

##### cookieImportMode

`"preserve-source"` \| `"domain-scoped-https"` \| `undefined`

#### Returns

`CookiesSetDetails`

***

### verifyCookieSynchronization()

> `private` **verifyCookieSynchronization**(`expectedCookies`, `targetSession`, `strict?`): `Promise`\<`void`\>

Defined in: [src/Main/Manager/ExternalBrowserManager.ts:801](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ExternalBrowserManager.ts#L801)

Performs the verify cookie synchronization operation.

#### Parameters

##### expectedCookies

readonly `Cookie`[]

##### targetSession

`Session`

##### strict?

`boolean` = `false`

#### Returns

`Promise`\<`void`\>

***

### waitForLogin()

> `private` **waitForLogin**(`browserContext`, `page`, `profilePath`, `completionPattern`, `startUrl`, `targetSession`, `targetWebContents`, `resetSessionOrigins?`, `replaceSessionCookies?`, `cookieImportMode?`, `awaitBrowserCleanup?`, `cookieSettleMs?`, `autoActivate?`, `requiredCookies?`, `strictCookieSynchronization?`): `Promise`\<[`ExternalLoginResult`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ExternalLoginResult/)\>

Defined in: [src/Main/Manager/ExternalBrowserManager.ts:149](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ExternalBrowserManager.ts#L149)

Waits for the for login.

#### Parameters

##### browserContext

`BrowserContext`

##### page

`Page`

##### profilePath

`string`

##### completionPattern

`RegExp`

##### startUrl

`string`

##### targetSession

`Session`

##### targetWebContents

`WebContents`

##### resetSessionOrigins?

readonly `string`[]

##### replaceSessionCookies?

`boolean` = `false`

##### cookieImportMode?

`"preserve-source"` \| `"domain-scoped-https"` \| `undefined`

##### awaitBrowserCleanup?

`boolean` = `false`

##### cookieSettleMs?

`number` = `0`

##### autoActivate?

###### fallbackLabels?

readonly `string`[]

The fallback labels value.

###### selector

`string`

The selector value.

##### requiredCookies?

readonly [`SiteCookieMetadata`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteCookieMetadata/)[] \| `undefined`

##### strictCookieSynchronization?

`boolean` = `false`

#### Returns

`Promise`\<[`ExternalLoginResult`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ExternalLoginResult/)\>
