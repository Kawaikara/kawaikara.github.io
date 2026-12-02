---
title: "WebExtensionManager"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Connects Provider declarations to browser clients without wrapping Electron in Platform."
displayPath: "Main/Manager/WebExtensionManager"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Manager/WebExtensionManager/classes/WebExtensionManager.md"
symbolKind: "Class"
---
Defined in: [src/Main/Manager/WebExtensionManager.ts:21](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/WebExtensionManager.ts#L21)

Connects Provider declarations to browser clients without wrapping Electron in Platform.

## Constructors

### Constructor

> **new WebExtensionManager**(`statePath`, `sites`, `viewerRuntime`, `getLocale?`): `WebExtensionManager`

Defined in: [src/Main/Manager/WebExtensionManager.ts:38](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/WebExtensionManager.ts#L38)

Constructs the adapter without starting a listener.

#### Parameters

##### statePath

`string`

##### sites

[`ProviderManager`](/api/staging/3.0.0/app/Main/Manager/ProviderManager/classes/ProviderManager/)

##### viewerRuntime

`Pick`\<[`ViewerRuntime`](/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerRuntime/interfaces/ViewerRuntime/), `"video"` \| `"viewer"`\>

##### getLocale?

() => [`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)

#### Returns

`WebExtensionManager`

## Properties

### bridge

> `private` `readonly` **bridge**: [`WebExtensionBridge`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionBridge/classes/WebExtensionBridge/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionBridge/classes/WebExtensionBridge/"><code>WebExtensionBridge</code></a></span>

Defined in: [src/Main/Manager/WebExtensionManager.ts:23](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/WebExtensionManager.ts#L23)

Transport with current catalog and desktop-owned permission decisions.

### pending?

> `private` `optional` **pending?**: [`object`](https://www.typescriptlang.org/docs/handbook/2/functions.html#object)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>object</code></a></span>

Defined in: [src/Main/Manager/WebExtensionManager.ts:25](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/WebExtensionManager.ts#L25)

The pending value.

#### detail

> **detail**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

The detail value.

#### id

> **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

The ID value.

#### resolve

> **resolve**: (`approved`) => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(approved) =&gt; void</code></a></span>

Callback used to handle resolve.

##### Parameters

###### approved

`boolean`

##### Returns

`void`

#### timer

> **timer**: `Timeout`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>Timeout</code></span>

The timer value.

***

### unsubscribe

> `private` `readonly` **unsubscribe**: () => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>() =&gt; void</code></a></span>

Defined in: [src/Main/Manager/WebExtensionManager.ts:36](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/WebExtensionManager.ts#L36)

Releases catalog observation at shutdown.

#### Returns

`void`

## Methods

### browsers()

> **browsers**(): `Promise`\<[`SupportedBrowser`](/api/staging/3.0.0/app/Main/Platform/Browsers/interfaces/SupportedBrowser/)[]\>

Defined in: [src/Main/Manager/WebExtensionManager.ts:145](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/WebExtensionManager.ts#L145)

Lists browsers available for an additional independent connection.

#### Returns

`Promise`\<[`SupportedBrowser`](/api/staging/3.0.0/app/Main/Platform/Browsers/interfaces/SupportedBrowser/)[]\>

***

### chooseBrowser()

> **chooseBrowser**(`development?`): `Promise`\<`void`\>

Defined in: [src/Main/Manager/WebExtensionManager.ts:149](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/WebExtensionManager.ts#L149)

Lets the user choose a portable or third-party browser without exposing its path to Renderer.

#### Parameters

##### development?

`boolean` = `false`

#### Returns

`Promise`\<`void`\>

***

### copyConnectionCode()

> **copyConnectionCode**(): `Promise`\<`void`\>

Defined in: [src/Main/Manager/WebExtensionManager.ts:191](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/WebExtensionManager.ts#L191)

Transfers a short-lived pairing secret only after a settings action.

#### Returns

`Promise`\<`void`\>

***

### decide()

> **decide**(`id`, `approved`): `void`

Defined in: [src/Main/Manager/WebExtensionManager.ts:172](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/WebExtensionManager.ts#L172)

Only trusted settings IPC can answer the current request.

#### Parameters

##### id

`string`

##### approved

`boolean`

#### Returns

`void`

***

### dispose()

> **dispose**(): `Promise`\<`void`\>

Defined in: [src/Main/Manager/WebExtensionManager.ts:200](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/WebExtensionManager.ts#L200)

Releases the listener during application shutdown.

#### Returns

`Promise`\<`void`\>

***

### finishApproval()

> `private` **finishApproval**(`approved`): `void`

Defined in: [src/Main/Manager/WebExtensionManager.ts:178](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/WebExtensionManager.ts#L178)

Performs the finish approval operation.

#### Parameters

##### approved

`boolean`

#### Returns

`void`

***

### revoke()

> **revoke**(`id?`): `Promise`\<`void`\>

Defined in: [src/Main/Manager/WebExtensionManager.ts:195](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/WebExtensionManager.ts#L195)

Removes the browser's authority immediately.

#### Parameters

##### id?

`string`

#### Returns

`Promise`\<`void`\>

***

### setDevelopment()

> **setDevelopment**(`value`): `Promise`\<`void`\>

Defined in: [src/Main/Manager/WebExtensionManager.ts:187](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/WebExtensionManager.ts#L187)

Selects the extension channel for app-initiated pairing.

#### Parameters

##### value

`boolean`

#### Returns

`Promise`\<`void`\>

***

### start()

> **start**(): `Promise`\<`void`\>

Defined in: [src/Main/Manager/WebExtensionManager.ts:135](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/WebExtensionManager.ts#L135)

Starts the authenticated local adapter.

#### Returns

`Promise`\<`void`\>

***

### status()

> **status**(): `object`

Defined in: [src/Main/Manager/WebExtensionManager.ts:160](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/WebExtensionManager.ts#L160)

Reads safe paired-client metadata.

#### Returns

`object`

##### approval

> **approval**: \{ `detail`: `string`; `id`: `string`; \} \| `undefined`

##### client

> **client**: `string`

##### connected

> **connected**: `boolean`

##### connections

> **connections**: `object`[]

##### extension

> **extension**: \{ `browser`: `string`; `browserVersion?`: `string`; `connectionMode?`: `"development"` \| `"production"`; `cpu?`: `string`; `development`: `boolean`; `icon?`: `string`; `name?`: `string`; `os?`: `string`; `osVersion?`: `string`; `version`: `string`; \} \| `undefined`

###### Union Members

###### Type Literal

\{ `browser`: `string`; `browserVersion?`: `string`; `connectionMode?`: `"development"` \| `"production"`; `cpu?`: `string`; `development`: `boolean`; `icon?`: `string`; `name?`: `string`; `os?`: `string`; `osVersion?`: `string`; `version`: `string`; \}

###### browser

> **browser**: `string`

The browser value.

###### browserVersion?

> `optional` **browserVersion?**: `string`

The browser version value.

###### connectionMode?

> `optional` **connectionMode?**: `"development"` \| `"production"`

The connection mode value.

###### cpu?

> `optional` **cpu?**: `string`

The cpu value.

###### development

> **development**: `boolean`

Whether the development option is enabled.

###### icon?

> `optional` **icon?**: `string`

The icon value.

###### name?

> `optional` **name?**: `string`

The name value.

###### os?

> `optional` **os?**: `string`

The OS value.

###### osVersion?

> `optional` **osVersion?**: `string`

The OS version value.

###### version

> **version**: `string`

The version value.

***

`undefined`

##### useDevelopment

> **useDevelopment**: `boolean`

***

### useExtension()

> **useExtension**(`browser?`, `development?`): `Promise`\<`void`\>

Defined in: [src/Main/Manager/WebExtensionManager.ts:139](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/WebExtensionManager.ts#L139)

Starts pairing in the default browser without exposing a code in the renderer.

#### Parameters

##### browser?

`string`

##### development?

`boolean` = `false`

#### Returns

`Promise`\<`void`\>
