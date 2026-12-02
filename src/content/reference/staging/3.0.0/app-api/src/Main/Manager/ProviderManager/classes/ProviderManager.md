---
title: "ProviderManager"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Registers Providers and manages their activation, context, and Plugins."
displayPath: "Main/Manager/ProviderManager"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Manager/ProviderManager/classes/ProviderManager.md"
symbolKind: "Class"
---
Defined in: [src/Main/Manager/ProviderManager.ts:82](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L82)

Registers Providers and manages their activation, context, and Plugins.

## Constructors

### Constructor

> **new ProviderManager**(`createContext`, `getPreferences`, `getCurrentAddress`, `onTransition?`, `externalApps?`, `readExternalCookies?`): `ProviderManager`

Defined in: [src/Main/Manager/ProviderManager.ts:138](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L138)

Creates an empty registry and its serialized Provider activation coordinator.

#### Parameters

##### createContext

[`SiteContextFactory`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/type-aliases/SiteContextFactory/)

Creates the runtime context for a selected storage profile
and permission set. Called during activation, never during catalog reads.

##### getPreferences

() => [`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/)

Reads the latest application preference snapshot on demand.

##### getCurrentAddress

() => `string`

Reads the active address for reload/removal recovery.

##### onTransition?

(`state`) => `void`

Receives loading/ready/failed notifications; defaults to a no-op.
Callbacks should not throw or await a new transition on this manager.

##### externalApps?

[`ExternalAppManager`](/api/staging/3.0.0/app/Main/Manager/ExternalAppManager/classes/ExternalAppManager/)

Optional external-app registry for static action dispatch.

##### readExternalCookies?

(`partition`, `url`) => `Promise`\<readonly [`ExternalAppCookie`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppAdapter/interfaces/ExternalAppCookie/)[]\>

Injected URL-filtered cookie reader for the Provider-selected profile.

#### Returns

`ProviderManager`

#### Remarks

Construction does not register Bundles, instantiate Providers or open windows.
The application owns this manager and requests disposal during shutdown.

## Properties

### activeContext?

> `private` `optional` **activeContext?**: [`SiteContext`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteContext/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteContext/"><code>SiteContext</code></a></span>

Defined in: [src/Main/Manager/ProviderManager.ts:1015](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L1015)

Whether the active context option is enabled.

### bundles

> `private` `readonly` **bundles**: `Map`\<`string`, [`RegisteredBundle`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredBundle/)\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredBundle/"><code>Map&lt;string, RegisteredBundle&gt;</code></a></span>

Defined in: [src/Main/Manager/ProviderManager.ts:88](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L88)

The bundles value.

***

### createContext

> `private` `readonly` **createContext**: [`SiteContextFactory`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/type-aliases/SiteContextFactory/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/type-aliases/SiteContextFactory/"><code>SiteContextFactory</code></a></span>

Defined in: [src/Main/Manager/ProviderManager.ts:140](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L140)

Runtime-context factory invoked with the selected profile and permissions.

***

### currentContextRetirement?

> `private` `optional` **currentContextRetirement?**: () => `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>() =&gt; Promise&lt;void&gt;</code></a></span>

Defined in: [src/Main/Manager/ProviderManager.ts:122](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L122)

Revokes Provider authority and begins its captured login cancellation.

#### Returns

`Promise`\<`void`\>

***

### currentLocale?

> `private` `optional` **currentLocale?**: [`SiteLocaleContext`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteLocaleContext/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteLocaleContext/"><code>SiteLocaleContext</code></a></span>

Defined in: [src/Main/Manager/ProviderManager.ts:103](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L103)

The current locale value.

***

### currentPagePipeline?

> `private` `optional` **currentPagePipeline?**: [`SitePagePipeline`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SitePagePipeline/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SitePagePipeline/"><code>SitePagePipeline</code></a></span>

Defined in: [src/Main/Manager/ProviderManager.ts:107](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L107)

The current page pipeline value.

***

### currentPagePolicyDisposables

> `private` `readonly` **currentPagePolicyDisposables**: [`Disposable`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/Disposable/)[] = `[]`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/Disposable/"><code>Disposable[]</code></a></span>

Defined in: [src/Main/Manager/ProviderManager.ts:111](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L111)

The current page policy disposables value.

***

### currentPluginRuntime?

> `private` `optional` **currentPluginRuntime?**: [`PluginRuntime`](/api/staging/3.0.0/app/Main/Functional/Bundle/Plugin/PluginRuntime/classes/PluginRuntime/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/Plugin/PluginRuntime/classes/PluginRuntime/"><code>PluginRuntime</code></a></span>

Defined in: [src/Main/Manager/ProviderManager.ts:97](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L97)

Plugin authority belongs to one Provider activation, never a global singleton.

***

### currentProvider?

> `private` `optional` **currentProvider?**: [`AbstractProvider`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/classes/AbstractProvider/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/classes/AbstractProvider/"><code>AbstractProvider</code></a></span>

Defined in: [src/Main/Manager/ProviderManager.ts:95](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L95)

The current provider value.

***

### currentProviderSettings

> `private` **currentProviderSettings**: [`ProviderSettings`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ProviderSettings/) = `{}`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ProviderSettings/"><code>ProviderSettings</code></a></span>

Defined in: [src/Main/Manager/ProviderManager.ts:99](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L99)

Snapshot actually applied to the current instance, not the preference draft.

***

### currentRuntime?

> `private` `optional` **currentRuntime?**: [`SiteRuntimeProfile`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/SiteRuntimeProfile/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/SiteRuntimeProfile/"><code>SiteRuntimeProfile</code></a></span>

Defined in: [src/Main/Manager/ProviderManager.ts:105](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L105)

The current runtime value.

***

### currentRuntimeDisposables

> `private` `readonly` **currentRuntimeDisposables**: [`Disposable`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/Disposable/)[] = `[]`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/Disposable/"><code>Disposable[]</code></a></span>

Defined in: [src/Main/Manager/ProviderManager.ts:109](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L109)

The current runtime disposables value.

***

### currentSiteId?

> `private` `optional` **currentSiteId?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Manager/ProviderManager.ts:101](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L101)

The current site ID value.

***

### dragDrop

> `readonly` **dragDrop**: [`DragDropManager`](/api/staging/3.0.0/app/Main/Manager/DragDropManager/classes/DragDropManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/DragDropManager/classes/DragDropManager/"><code>DragDropManager</code></a></span>

Defined in: [src/Main/Manager/ProviderManager.ts:84](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L84)

Drop discovery includes inactive Providers and follows Bundle ownership.

***

### externalApps?

> `private` `readonly` `optional` **externalApps?**: [`ExternalAppManager`](/api/staging/3.0.0/app/Main/Manager/ExternalAppManager/classes/ExternalAppManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/ExternalAppManager/classes/ExternalAppManager/"><code>ExternalAppManager</code></a></span>

Defined in: [src/Main/Manager/ProviderManager.ts:150](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L150)

Narrow external-app facade supplied by application composition.

***

### getCurrentAddress

> `private` `readonly` **getCurrentAddress**: () => `string`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>() =&gt; string</code></a></span>

Defined in: [src/Main/Manager/ProviderManager.ts:144](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L144)

Reads the active document address for transition recovery.

#### Returns

`string`

***

### getPreferences

> `private` `readonly` **getPreferences**: () => [`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/"><code>() =&gt; PreferenceState</code></a></span>

Defined in: [src/Main/Manager/ProviderManager.ts:142](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L142)

Reads current preferences rather than capturing a stale startup snapshot.

#### Returns

[`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/)

***

### onTransition

> `private` `readonly` **onTransition**: (`state`) => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(state) =&gt; void</code></a></span>

Defined in: [src/Main/Manager/ProviderManager.ts:146](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L146)

Reports queued activation independently of captured outgoing teardown.

#### Parameters

##### state

[`SiteTransitionState`](/api/staging/3.0.0/app/Common/SiteTransition/interfaces/SiteTransitionState/)

#### Returns

`void`

***

### pluginBrowserProfiles

> `private` `readonly` **pluginBrowserProfiles**: `Map`\<`string`, [`BrowserProfileInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BrowserProfileInfo/)\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/BrowserProfileInfo/"><code>Map&lt;string, BrowserProfileInfo&gt;</code></a></span>

Defined in: [src/Main/Manager/ProviderManager.ts:113](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L113)

The plugin browser profiles value.

***

### readExternalCookies?

> `private` `readonly` `optional` **readExternalCookies?**: (`partition`, `url`) => `Promise`\<readonly [`ExternalAppCookie`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppAdapter/interfaces/ExternalAppCookie/)[]\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppAdapter/interfaces/ExternalAppCookie/"><code>(partition, url) =&gt; Promise&lt;readonly ExternalAppCookie[]&gt;</code></a></span>

Defined in: [src/Main/Manager/ProviderManager.ts:152](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L152)

Injected resource reader; native cookie/session implementation stays outside the manager.

#### Parameters

##### partition

`string`

##### url

`string`

#### Returns

`Promise`\<readonly [`ExternalAppCookie`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppAdapter/interfaces/ExternalAppCookie/)[]\>

***

### retiredSiteCleanups

> `private` `readonly` **retiredSiteCleanups**: `Set`\<`Promise`\<`void`\>\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set"><code>Set&lt;Promise&lt;void&gt;&gt;</code></a></span>

Defined in: [src/Main/Manager/ProviderManager.ts:120](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L120)

Outgoing cleanup tasks hold snapshots, never the successor's mutable fields.

***

### runtimePlugins

> `private` `readonly` **runtimePlugins**: `Map`\<`string`, [`RegisteredRuntimePlugin`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredRuntimePlugin/)\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredRuntimePlugin/"><code>Map&lt;string, RegisteredRuntimePlugin&gt;</code></a></span>

Defined in: [src/Main/Manager/ProviderManager.ts:90](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L90)

The runtime plugins value.

***

### sites

> `private` `readonly` **sites**: `Map`\<`string`, [`RegisteredProvider`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredProvider/)\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredProvider/"><code>Map&lt;string, RegisteredProvider&gt;</code></a></span>

Defined in: [src/Main/Manager/ProviderManager.ts:86](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L86)

The sites value.

***

### siteTransition

> `private` **siteTransition**: `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>Promise&lt;void&gt;</code></a></span>

Defined in: [src/Main/Manager/ProviderManager.ts:118](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L118)

Serializes Provider teardown and activation across every caller.

***

### webExtensionListeners

> `private` `readonly` **webExtensionListeners**: `Set`\<() => `void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set"><code>Set&lt;() =&gt; void&gt;</code></a></span>

Defined in: [src/Main/Manager/ProviderManager.ts:281](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L281)

Observers see committed registration changes, including temporary removal during replacement.

***

### webExtensionUpdateDepth

> `private` **webExtensionUpdateDepth**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `0`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Main/Manager/ProviderManager.ts:291](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L291)

Replacement temporarily unregisters Providers; permission scopes are reconciled at commit.

## Methods

### activatePlugins()

> `private` **activatePlugins**(`registration`): `Promise`\<`void`\>

Defined in: [src/Main/Manager/ProviderManager.ts:870](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L870)

Performs the activate plugins operation.

#### Parameters

##### registration

[`RegisteredProvider`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredProvider/)

#### Returns

`Promise`\<`void`\>

***

### allowNavigation()

> **allowNavigation**(`url`): `boolean`

Defined in: [src/Main/Manager/ProviderManager.ts:727](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L727)

Performs the allow navigation operation.

#### Parameters

##### url

`string`

#### Returns

`boolean`

***

### allowPictureInPicture()

> **allowPictureInPicture**(`url`): `boolean`

Defined in: [src/Main/Manager/ProviderManager.ts:788](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L788)

Performs the allow picture in picture operation.

#### Parameters

##### url

`string`

#### Returns

`boolean`

***

### applyCurrentProviderSettings()

> **applyCurrentProviderSettings**(): `Promise`\<`void`\>

Defined in: [src/Main/Manager/ProviderManager.ts:581](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L581)

Applies saved settings to the activation that was current when this request began.

#### Returns

`Promise`\<`void`\>

A promise fulfilled after in-place settings/Plugin synchronization or a required reload.

#### Remarks

Runs through the transition queue and ignores the request if its captured
activation is no longer current. Settings that require reload recreate the Provider
and restore its previous HTTP(S) address. Other settings are passed to the current
Provider and Plugin runtime. Errors propagate; this method does not persist the draft.

***

### beginWebExtensionUpdate()

> **beginWebExtensionUpdate**(): () => `void`

Defined in: [src/Main/Manager/ProviderManager.ts:293](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L293)

Defers grant pruning across a transactional Bundle replacement or its rollback.

#### Returns

() => `void`

***

### catalogContext()

> `private` **catalogContext**(): [`ProviderCatalogContext`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/ProviderCatalog/interfaces/ProviderCatalogContext/)

Defined in: [src/Main/Manager/ProviderManager.ts:364](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L364)

Captures one consistent preference/runtime snapshot for a catalog projection.

#### Returns

[`ProviderCatalogContext`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/ProviderCatalog/interfaces/ProviderCatalogContext/)

***

### createPictureInPictureSubtitleController()

> **createPictureInPictureSubtitleController**(`session`): [`PictureInPictureSubtitleController`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/PictureInPictureSubtitleController/) \| `Promise`\<[`PictureInPictureSubtitleController`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/PictureInPictureSubtitleController/) \| `undefined`\> \| `undefined`

Defined in: [src/Main/Manager/ProviderManager.ts:807](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L807)

Resolve Provider behavior while preserving the existing page permission boundary.

#### Parameters

##### session

[`ProviderPictureInPictureSession`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ProviderPictureInPictureSession/)

#### Returns

[`PictureInPictureSubtitleController`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/PictureInPictureSubtitleController/) \| `Promise`\<[`PictureInPictureSubtitleController`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/PictureInPictureSubtitleController/) \| `undefined`\> \| `undefined`

***

### currentProviderContext()

> `private` **currentProviderContext**(): [`SiteContext`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteContext/)

Defined in: [src/Main/Manager/ProviderManager.ts:1018](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L1018)

Performs the current provider context operation.

#### Returns

[`SiteContext`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteContext/)

***

### currentProviderHasPermission()

> `private` **currentProviderHasPermission**(`permission`): `boolean`

Defined in: [src/Main/Manager/ProviderManager.ts:845](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L845)

Performs the current provider has permission operation.

#### Parameters

##### permission

[`SitePermission`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/SitePermission/)

#### Returns

`boolean`

***

### dispose()

> **dispose**(): `Promise`\<`void`\>

Defined in: [src/Main/Manager/ProviderManager.ts:855](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L855)

Releases the operation.

#### Returns

`Promise`\<`void`\>

***

### disposeCurrentPagePolicy()

> `private` **disposeCurrentPagePolicy**(): `void`

Defined in: [src/Main/Manager/ProviderManager.ts:985](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L985)

Releases the current page policy.

#### Returns

`void`

***

### disposeCurrentRuntimeServices()

> `private` **disposeCurrentRuntimeServices**(): `void`

Defined in: [src/Main/Manager/ProviderManager.ts:960](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L960)

Releases the current runtime services.

#### Returns

`void`

***

### drainRetiredSiteCleanups()

> `private` **drainRetiredSiteCleanups**(): `Promise`\<`void`\>

Defined in: [src/Main/Manager/ProviderManager.ts:946](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L946)

Shutdown, Bundle removal, and storage resets still require complete cleanup.

#### Returns

`Promise`\<`void`\>

***

### findBrowserProfile()

> `private` **findBrowserProfile**(`id`, `preferences`): [`BrowserProfileInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BrowserProfileInfo/) \| `undefined`

Defined in: [src/Main/Manager/ProviderManager.ts:1007](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L1007)

Resolves a profile from the current registry.

#### Parameters

##### id

`string`

##### preferences

[`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/)

#### Returns

[`BrowserProfileInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BrowserProfileInfo/) \| `undefined`

***

### getActiveProviderId()

> **getActiveProviderId**(): `string` \| `undefined`

Defined in: [src/Main/Manager/ProviderManager.ts:400](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L400)

Current drop target for Local registrations; menu layers do not change it.

#### Returns

`string` \| `undefined`

***

### getCurrentShortFormVideoDescriptor()

> **getCurrentShortFormVideoDescriptor**(): [`ShortFormVideoDescriptor`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ShortFormVideoDescriptor/) \| `undefined`

Defined in: [src/Main/Manager/ProviderManager.ts:553](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L553)

Returns the current short form video descriptor.

#### Returns

[`ShortFormVideoDescriptor`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ShortFormVideoDescriptor/) \| `undefined`

***

### getCurrentShortFormVideoPublisher()

> **getCurrentShortFormVideoPublisher**(): `Promise`\<[`ShortFormVideoPublisher`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ShortFormVideoPublisher/) \| `undefined`\>

Defined in: [src/Main/Manager/ProviderManager.ts:561](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L561)

Returns the current short form video publisher.

#### Returns

`Promise`\<[`ShortFormVideoPublisher`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ShortFormVideoPublisher/) \| `undefined`\>

***

### getCurrentSiteId()

> **getCurrentSiteId**(): `string` \| `undefined`

Defined in: [src/Main/Manager/ProviderManager.ts:548](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L548)

Returns the current site ID.

#### Returns

`string` \| `undefined`

***

### getPictureInPictureContentOverlaySelectors()

> **getPictureInPictureContentOverlaySelectors**(): readonly `string`[]

Defined in: [src/Main/Manager/ProviderManager.ts:798](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L798)

Returns the picture in picture content overlay selectors.

#### Returns

readonly `string`[]

***

### getProviderSettings()

> `private` **getProviderSettings**(`providerId`): [`ProviderSettings`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ProviderSettings/)

Defined in: [src/Main/Manager/ProviderManager.ts:720](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L720)

Returns the provider settings.

#### Parameters

##### providerId

`string`

#### Returns

[`ProviderSettings`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ProviderSettings/)

***

### getTabNavigationPolicy()

> **getTabNavigationPolicy**(`url`): `"menu"` \| `"controls"`

Defined in: [src/Main/Manager/ProviderManager.ts:757](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L757)

Reads the active Provider's route policy without letting old or faulty bundles break input.

#### Parameters

##### url

`string`

#### Returns

`"menu"` \| `"controls"`

***

### handleAction()

> **handleAction**(`action`): `Promise`\<`boolean`\>

Defined in: [src/Main/Manager/ProviderManager.ts:713](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L713)

Handles the action.

#### Parameters

##### action

`string`

#### Returns

`Promise`\<`boolean`\>

***

### handleWebExtensionAction()

> **handleWebExtensionAction**(`providerId`, `request`): `Promise`\<`void` \| [`WebExtensionResult`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/WebExtensionResult/)\>

Defined in: [src/Main/Manager/ProviderManager.ts:320](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L320)

Routes only a declared custom browser action to its registered desktop Provider.

#### Parameters

##### providerId

`string`

##### request

[`WebExtensionInvocation`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/WebExtensionInvocation/)

#### Returns

`Promise`\<`void` \| [`WebExtensionResult`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/WebExtensionResult/)\>

***

### has()

> **has**(`id`): `boolean`

Defined in: [src/Main/Manager/ProviderManager.ts:840](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L840)

Determines whether the unnamed declaration condition applies.

#### Parameters

##### id

`string`

#### Returns

`boolean`

***

### installBrowserIdentity()

> `private` **installBrowserIdentity**(`context`, `metadata`): `void`

Defined in: [src/Main/Manager/ProviderManager.ts:951](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L951)

Retains the browser identity subscription for the current activation.

#### Parameters

##### context

[`SiteContext`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteContext/)

##### metadata

[`ProviderMetadata`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ProviderMetadata/)

#### Returns

`void`

***

### installPagePictureInPicturePolicy()

> `private` **installPagePictureInPicturePolicy**(`context`, `metadata`): () => `Promise`\<`void`\>

Defined in: [src/Main/Manager/ProviderManager.ts:973](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L973)

Replaces the activation-owned page policy and returns its refresh operation.

#### Parameters

##### context

[`SiteContext`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteContext/)

##### metadata

[`ProviderMetadata`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ProviderMetadata/)

#### Returns

() => `Promise`\<`void`\>

***

### isCurrentSite()

> **isCurrentSite**(`id`): `boolean`

Defined in: [src/Main/Manager/ProviderManager.ts:395](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L395)

Determines whether the current site condition applies.

#### Parameters

##### id

`string`

#### Returns

`boolean`

***

### listBrowserDataPartitions()

> **listBrowserDataPartitions**(): `string`[]

Defined in: [src/Main/Manager/ProviderManager.ts:669](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L669)

Lists known partitions without activating their Providers.

#### Returns

`string`[]

***

### listBundles()

> **listBundles**(): [`BundleRuntimeInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BundleRuntimeInfo/)[]

Defined in: [src/Main/Manager/ProviderManager.ts:387](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L387)

Returns the Bundle settings catalog for the current committed registry.

#### Returns

[`BundleRuntimeInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BundleRuntimeInfo/)[]

Bundles sorted by display name, including localized Provider settings and
Plugin states derived from one captured preference/runtime snapshot.

#### Remarks

Delegates presentation mapping to listBundleRuntimeInfo(). Does not activate
Providers or persist settings; consumers must treat the result as read-only.

***

### listExternalAppProviders()

> **listExternalAppProviders**(): `object`[]

Defined in: [src/Main/Manager/ProviderManager.ts:310](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L310)

Lists current manifest-declared external app consumers for trusted settings.

#### Returns

***

### listMenuItems()

> **listMenuItems**(): [`SiteMenuItem`](/api/staging/3.0.0/app/Common/IPC/interfaces/SiteMenuItem/)[]

Defined in: [src/Main/Manager/ProviderManager.ts:359](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L359)

Projects the current registry into visible menu items.

#### Returns

[`SiteMenuItem`](/api/staging/3.0.0/app/Common/IPC/interfaces/SiteMenuItem/)[]

***

### listWebExtensionProviders()

> **listWebExtensionProviders**(): [`WebExtensionProvider`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionBridge/InternalDeclarations/interfaces/WebExtensionProvider/)[]

Defined in: [src/Main/Manager/ProviderManager.ts:315](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L315)

Publishes static browser declarations without activating Providers.

#### Returns

[`WebExtensionProvider`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/WebExtensionBridge/InternalDeclarations/interfaces/WebExtensionProvider/)[]

***

### load()

> **load**(`id`): `Promise`\<`void`\>

Defined in: [src/Main/Manager/ProviderManager.ts:415](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L415)

Queues activation of a registered Provider behind earlier requested transitions.

#### Parameters

##### id

`string`

Registered Provider identifier.

#### Returns

`Promise`\<`void`\>

A promise fulfilled after context creation, settings, Plugin activation,
Provider load and required page-policy refresh complete.

#### Throws

When the ID is unknown or any activation stage fails.

#### Remarks

Retires previous authority before starting the successor. Captured outgoing
cleanup may continue asynchronously; it cannot mutate successor state. Reports
loading/ready/failed states through the transition callback.

***

### loadRegisteredSite()

> `private` **loadRegisteredSite**(`id`, `registration`): `Promise`\<`void`\>

Defined in: [src/Main/Manager/ProviderManager.ts:460](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L460)

Activates the next Provider without waiting for captured outgoing async cleanup.

#### Parameters

##### id

`string`

##### registration

[`RegisteredProvider`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredProvider/)

#### Returns

`Promise`\<`void`\>

***

### loadSite()

> `private` **loadSite**(`id`): `Promise`\<`void`\>

Defined in: [src/Main/Manager/ProviderManager.ts:420](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L420)

Loads one Provider while the site transition queue is held.

#### Parameters

##### id

`string`

#### Returns

`Promise`\<`void`\>

***

### notifyWebExtensionChanges()

> `private` **notifyWebExtensionChanges**(): `void`

Defined in: [src/Main/Manager/ProviderManager.ts:304](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L304)

Announces only the settled registry, preserving consent for selector-only updates.

#### Returns

`void`

***

### openUrl()

> **openUrl**(`id`, `url`): `Promise`\<`void`\>

Defined in: [src/Main/Manager/ProviderManager.ts:532](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L532)

Activates a Provider and navigates it while holding the site transition queue.

#### Parameters

##### id

`string`

Registered Provider selected for the URL.

##### url

`string`

Target URL; context navigation still enforces the Provider's permissions and policy.

#### Returns

`Promise`\<`void`\>

A promise fulfilled after activation and navigation handoff.

#### Throws

For activation or navigation errors other than Chromium navigation-aborted
errors, which are tolerated because streaming SPAs can replace an initial navigation.

#### Remarks

Call resolveAddress() first when starting from untrusted user address input.

***

### pluginsFor()

> `private` **pluginsFor**(`providerId`): [`RegisteredRuntimePlugin`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredRuntimePlugin/)[]

Defined in: [src/Main/Manager/ProviderManager.ts:880](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L880)

All attached Plugins use the same physical/declared scope resolution.

#### Parameters

##### providerId

`string`

#### Returns

[`RegisteredRuntimePlugin`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredRuntimePlugin/)[]

***

### refreshCurrentBrowserProfile()

> **refreshCurrentBrowserProfile**(): `Promise`\<`boolean`\>

Defined in: [src/Main/Manager/ProviderManager.ts:625](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L625)

Performs the refresh current browser profile operation.

#### Returns

`Promise`\<`boolean`\>

***

### registerBundle()

> **registerBundle**(`bundle`): `void`

Defined in: [src/Main/Manager/ProviderManager.ts:168](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L168)

Validates a loaded Bundle and commits its Provider, Plugin and profile registrations.

#### Parameters

##### bundle

[`BundleDefinition`](/api/staging/3.0.0/app/Main/Manager/ProviderManager/InternalDeclarations/interfaces/BundleDefinition/)

Loaded definition with constructors and resolved source resources.

#### Returns

`void`

#### Throws

When registration staging fails, leaving existing registry maps unchanged.
Errors from commit-time integrations or change subscribers also propagate.

#### Remarks

Does not load a Provider or read Bundle files. Validation precedes map writes;
WebExtension subscribers are notified after commit. Use the Bundle host transaction
for install rollback rather than assuming subscriber errors roll back automatically.

***

### requestDownload()

> **requestDownload**(`providerId`, `url`): `Promise`\<[`ProviderDownloadDispatchResult`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/ProviderDownloads/interfaces/ProviderDownloadDispatchResult/)\>

Defined in: [src/Main/Manager/ProviderManager.ts:343](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L343)

Dispatches a declared download to the Provider without activating or constructing it.

#### Parameters

##### providerId

`string`

Registered Provider whose download declaration grants this route.

##### url

`string`

HTTPS source; must resolve to the requested Provider's declared hosts.

#### Returns

`Promise`\<[`ProviderDownloadDispatchResult`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/ProviderDownloads/interfaces/ProviderDownloadDispatchResult/)\>

Provider-selected app and handoff result, including unavailability.

#### Throws

For missing declarations/services, mismatched hosts, or handler/transport failures.

***

### resolveAddress()

> **resolveAddress**(`value`): [`ResolvedSiteAddress`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/ResolvedSiteAddress/) \| `undefined`

Defined in: [src/Main/Manager/ProviderManager.ts:740](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L740)

Resolves input against the hosts declared by all registered Providers.

#### Parameters

##### value

`string`

User address or supported application open URL.

#### Returns

[`ResolvedSiteAddress`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/ResolvedSiteAddress/) \| `undefined`

The matching Provider and normalized HTTPS address, or undefined if invalid/unmatched.

#### Remarks

This is a pure lookup through resolveProviderAddress(); it neither navigates
nor activates the selected Provider.

***

### resolveBrowserProfile()

> `private` **resolveBrowserProfile**(`registration`): [`SiteRuntimeProfile`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/SiteRuntimeProfile/)

Defined in: [src/Main/Manager/ProviderManager.ts:996](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L996)

Selects the runtime using current preferences and registered profiles.

#### Parameters

##### registration

[`RegisteredProvider`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredProvider/)

#### Returns

[`SiteRuntimeProfile`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/SiteRuntimeProfile/)

***

### resolveBrowserProfileDataTarget()

> **resolveBrowserProfileDataTarget**(`profileId`): [`BrowserDataTarget`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/BrowserDataTarget/) \| `undefined`

Defined in: [src/Main/Manager/ProviderManager.ts:637](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L637)

Resolves the browser profile data target.

#### Parameters

##### profileId

`string`

#### Returns

[`BrowserDataTarget`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/BrowserDataTarget/) \| `undefined`

***

### resolveIsolatedSiteDataTarget()

> **resolveIsolatedSiteDataTarget**(`siteId`): [`BrowserDataTarget`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/BrowserDataTarget/) \| `undefined`

Defined in: [src/Main/Manager/ProviderManager.ts:654](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L654)

Resolves the isolated site data target.

#### Parameters

##### siteId

`string`

#### Returns

[`BrowserDataTarget`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/BrowserDataTarget/) \| `undefined`

***

### resolveLocales()

> `private` **resolveLocales**(`registration`): [`SiteLocaleContext`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteLocaleContext/)

Defined in: [src/Main/Manager/ProviderManager.ts:1024](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L1024)

Resolves locale choices from the current preference and Bundle declarations.

#### Parameters

##### registration

[`RegisteredProvider`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredProvider/)

#### Returns

[`SiteLocaleContext`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteLocaleContext/)

***

### resolveNewWindowPolicy()

> **resolveNewWindowPolicy**(`url`): [`NewWindowPolicy`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/NewWindowPolicy/)

Defined in: [src/Main/Manager/ProviderManager.ts:707](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L707)

Resolves the new window policy.

#### Parameters

##### url

`string`

#### Returns

[`NewWindowPolicy`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/NewWindowPolicy/)

***

### resolveSpaceKeyAction()

> **resolveSpaceKeyAction**(`url`): (() => `Promise`\<`boolean`\>) \| `undefined`

Defined in: [src/Main/Manager/ProviderManager.ts:769](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L769)

Captures a Provider-owned playback action; retired Providers cannot execute queued commands.

#### Parameters

##### url

`string`

#### Returns

(() => `Promise`\<`boolean`\>) \| `undefined`

***

### retireCurrent()

> `private` **retireCurrent**(): `Promise`\<`void`\>

Defined in: [src/Main/Manager/ProviderManager.ts:893](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L893)

Releases app-owned policy authority immediately, then retires captured instances.

#### Returns

`Promise`\<`void`\>

***

### rollbackBundleRegistration()

> **rollbackBundleRegistration**(`bundleId`): `void`

Defined in: [src/Main/Manager/ProviderManager.ts:207](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L207)

Removes one Bundle's registrations and recomposes settings on remaining Providers.

#### Parameters

##### bundleId

`string`

Registered Bundle identifier; unknown identifiers are ignored.

#### Returns

`void`

#### Remarks

Removes owned drop routes, Plugins and browser profiles, then notifies
catalog subscribers. This synchronous operation does not unload the active Provider.
Call unregisterBundle() for normal removal or use it after a safe install rollback.

***

### runSiteTransition()

> `private` **runSiteTransition**\<`T`\>(`operation`): `Promise`\<`T`\>

Defined in: [src/Main/Manager/ProviderManager.ts:860](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L860)

Runs a site transition after every previously requested transition.

#### Type Parameters

##### T

`T`

#### Parameters

##### operation

() => `Promise`\<`T`\>

#### Returns

`Promise`\<`T`\>

***

### subscribeWebExtensions()

> **subscribeWebExtensions**(`listener`): () => `void`

Defined in: [src/Main/Manager/ProviderManager.ts:283](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L283)

Subscribes the external catalog without activating a Provider instance.

#### Parameters

##### listener

() => `void`

#### Returns

() => `void`

***

### transformRequest()

> **transformRequest**(`details`): [`SiteRequestRedirect`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteRequestRedirect/) \| `undefined`

Defined in: [src/Main/Manager/ProviderManager.ts:745](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L745)

Performs the transform request operation.

#### Parameters

##### details

[`SiteRequestDetails`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteRequestDetails/)

#### Returns

[`SiteRequestRedirect`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteRequestRedirect/) \| `undefined`

***

### transformRequestHeaders()

> **transformRequestHeaders**(`details`): [`SiteRequestHeaders`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/SiteRequestHeaders/) \| `undefined`

Defined in: [src/Main/Manager/ProviderManager.ts:821](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L821)

Performs the transform request headers operation.

#### Parameters

##### details

[`SiteRequestDetails`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteRequestDetails/)

#### Returns

[`SiteRequestHeaders`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/SiteRequestHeaders/) \| `undefined`

***

### unloadCurrent()

> `private` **unloadCurrent**(): `Promise`\<`void`\>

Defined in: [src/Main/Manager/ProviderManager.ts:887](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L887)

Performs the unload current operation.

#### Returns

`Promise`\<`void`\>

***

### unregisterBundle()

> **unregisterBundle**(`bundleId`): `Promise`\<\{ `activeSiteId?`: `string`; `activeUrl?`: `string`; \}\>

Defined in: [src/Main/Manager/ProviderManager.ts:246](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L246)

Serializes Bundle removal with Provider transitions and outstanding retirement cleanup.

#### Parameters

##### bundleId

`string`

Bundle to remove, including its attached Plugins and profile registrations.

#### Returns

`Promise`\<\{ `activeSiteId?`: `string`; `activeUrl?`: `string`; \}\>

The affected active Provider ID and its previous address, when either the
Provider or one of its attached Plugins belongs to the removed Bundle.

#### Remarks

Unloads an affected active Provider and drains retired cleanup before removing
registrations. Browser Session storage is preserved for development reloads.
Cleanup failures reject the operation before registry removal completes.

***

### withPartitionSuspended()

> **withPartitionSuspended**\<`T`\>(`partition`, `operation`): `Promise`\<`T`\>

Defined in: [src/Main/Manager/ProviderManager.ts:687](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/ProviderManager.ts#L687)

Runs a storage operation with any Provider using that partition temporarily unloaded.

#### Type Parameters

##### T

`T`

#### Parameters

##### partition

`string`

Exact Electron partition identifier to suspend.

##### operation

() => `Promise`\<`T`\>

Asynchronous storage operation, invoked after relevant teardown and cleanup.

#### Returns

`Promise`\<`T`\>

The operation's result after the previously active Provider has been reloaded, if needed.

#### Remarks

Holds the site transition queue. Reload is attempted in finally even when
operation rejects. If reload itself fails, that failure can replace the operation error.
The operation must not await another queued transition on this manager.
