---
title: "AbstractProvider"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Provider"
description: "Owns one active site integration. Kawaikara supplies its context, applies initial settings, calls load(), and calls unload() when retiring the instance. Override policies rather than manipulating Electron windows."
displayPath: "Provider"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/Provider/classes/AbstractProvider.md"
symbolKind: "Class"
---
Defined in: [packages/site-api/src/Provider.ts:389](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L389)

Owns one active site integration. Kawaikara supplies its context, applies
initial settings, calls load(), and calls unload() when retiring the instance.
Override policies rather than manipulating Electron windows.

## Extended by

- [`AbstractUrlProvider`](/api/staging/3.0.0/site-api/Provider/classes/AbstractUrlProvider/)

## Constructors

### Constructor

> `protected` **new AbstractProvider**(`context`): `AbstractProvider`

Defined in: [packages/site-api/src/Provider.ts:394](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L394)

Creates an instance of AbstractProvider.

#### Parameters

##### context

[`SiteContext`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteContext/)

The context value.

#### Returns

`AbstractProvider`

## Properties

### context

> `protected` `readonly` **context**: [`SiteContext`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteContext/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteContext/"><code>SiteContext</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:396](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L396)

The context value.

### subscriptions

> `protected` `readonly` **subscriptions**: [`DisposableStore`](/api/staging/3.0.0/site-api/Disposable/classes/DisposableStore/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Disposable/classes/DisposableStore/"><code>DisposableStore</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:391](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L391)

The subscriptions value.

## Methods

### allowNavigation()

> **allowNavigation**(`_url`): `boolean`

Defined in: [packages/site-api/src/Provider.ts:434](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L434)

Block a main-frame navigation before Electron commits it.

#### Parameters

##### \_url

`string`

#### Returns

`boolean`

***

### allowPictureInPicture()

> **allowPictureInPicture**(`_url`): `boolean`

Defined in: [packages/site-api/src/Provider.ts:468](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L468)

Decide whether PiP may start for the current page URL.

#### Parameters

##### \_url

`string`

#### Returns

`boolean`

***

### createPictureInPictureSubtitleController()

> **createPictureInPictureSubtitleController**(`session`): [`PictureInPictureSubtitleController`](/api/staging/3.0.0/site-api/PictureInPictureSubtitles/interfaces/PictureInPictureSubtitleController/) \| `Promise`\<[`PictureInPictureSubtitleController`](/api/staging/3.0.0/site-api/PictureInPictureSubtitles/interfaces/PictureInPictureSubtitleController/) \| `undefined`\> \| `undefined`

Defined in: [packages/site-api/src/Provider.ts:477](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L477)

Override for site-specific caption targets or arbitrary subtitle logic.
The App applies the common preference and disposes this adapter on exit,
failed entry, navigation, or player replacement. Returning undefined opts out.

#### Parameters

##### session

[`ProviderPictureInPictureSession`](/api/staging/3.0.0/site-api/PictureInPictureSubtitles/interfaces/ProviderPictureInPictureSession/)

#### Returns

[`PictureInPictureSubtitleController`](/api/staging/3.0.0/site-api/PictureInPictureSubtitles/interfaces/PictureInPictureSubtitleController/) \| `Promise`\<[`PictureInPictureSubtitleController`](/api/staging/3.0.0/site-api/PictureInPictureSubtitles/interfaces/PictureInPictureSubtitleController/) \| `undefined`\> \| `undefined`

***

### getShortFormVideoPublisher()

> **getShortFormVideoPublisher**(): `Promise`\<[`ShortFormVideoPublisher`](/api/staging/3.0.0/site-api/ShortFormVideo/interfaces/ShortFormVideoPublisher/) \| `undefined`\>

Defined in: [packages/site-api/src/Provider.ts:427](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L427)

Resolve the active short video's publisher for the standard quick-ban action.

#### Returns

`Promise`\<[`ShortFormVideoPublisher`](/api/staging/3.0.0/site-api/ShortFormVideo/interfaces/ShortFormVideoPublisher/) \| `undefined`\>

***

### getSpaceKeyAction()

> **getSpaceKeyAction**(`_url`): `string` \| `undefined`

Defined in: [packages/site-api/src/Provider.ts:463](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L463)

Optional action dispatched by the App for plain Space on this URL, including PiP.
Return undefined to keep page-native behavior outside PiP. The action is sent
directly to this Provider's onAction. Composition and modifiers are excluded;
text editors retain Space outside PiP.
Keep this synchronous and side-effect free. Resolve the current player inside onAction,
since PiP exit or SPA navigation may replace the media element.

#### Parameters

##### \_url

`string`

#### Returns

`string` \| `undefined`

***

### getTabNavigationPolicy()

> **getTabNavigationPolicy**(`_url`): `"menu"` \| `"controls"`

Defined in: [packages/site-api/src/Provider.ts:451](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L451)

Selects Tab ownership for the current URL. Controls preserves native control traversal;
menu gives Kawaikara's menu shortcut priority over non-editable player controls.
Text editing and explicit Escape release remain App-owned safety rules.
Called synchronously on input: keep this pure and inexpensive. Older bundles default to controls.

#### Parameters

##### \_url

`string`

#### Returns

`"menu"` \| `"controls"`

***

### load()

> `abstract` **load**(): `Promise`\<`void`\>

Defined in: [packages/site-api/src/Provider.ts:404](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L404)

Start this Provider after initial settings have been applied. Implementations
must await required setup and navigation so failures reach the host. The base
AbstractProvider supplies no loading behavior.

#### Returns

`Promise`\<`void`\>

***

### onAction()

> **onAction**(`_action`): `Promise`\<`boolean`\>

Defined in: [packages/site-api/src/Provider.ts:416](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L416)

Handle an action URL created with context.actions.createUrl().

#### Parameters

##### \_action

`string`

#### Returns

`Promise`\<`boolean`\>

***

### onBeforeRequest()

> **onBeforeRequest**(`_details`): [`SiteRequestRedirect`](/api/staging/3.0.0/site-api/Provider/interfaces/SiteRequestRedirect/) \| `undefined`

Defined in: [packages/site-api/src/Provider.ts:439](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L439)

Optionally cancel or redirect a network request before it is sent.

#### Parameters

##### \_details

[`SiteRequestDetails`](/api/staging/3.0.0/site-api/Provider/interfaces/SiteRequestDetails/)

#### Returns

[`SiteRequestRedirect`](/api/staging/3.0.0/site-api/Provider/interfaces/SiteRequestRedirect/) \| `undefined`

***

### onBeforeSendHeaders()

> **onBeforeSendHeaders**(`_details`): [`SiteRequestHeaders`](/api/staging/3.0.0/site-api/Provider/type-aliases/SiteRequestHeaders/) \| `undefined`

Defined in: [packages/site-api/src/Provider.ts:487](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L487)

Optionally replace request headers for the current site.

#### Parameters

##### \_details

[`SiteRequestDetails`](/api/staging/3.0.0/site-api/Provider/interfaces/SiteRequestDetails/)

#### Returns

[`SiteRequestHeaders`](/api/staging/3.0.0/site-api/Provider/type-aliases/SiteRequestHeaders/) \| `undefined`

***

### onNewWindow()

> **onNewWindow**(`url`): [`NewWindowPolicy`](/api/staging/3.0.0/site-api/SiteContext/type-aliases/NewWindowPolicy/)

Defined in: [packages/site-api/src/Provider.ts:407](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L407)

Decide how a target=_blank/window.open navigation should be handled.

#### Parameters

##### url

`string`

#### Returns

[`NewWindowPolicy`](/api/staging/3.0.0/site-api/SiteContext/type-aliases/NewWindowPolicy/)

***

### onSettingsChanged()

> **onSettingsChanged**(`_settings`): `Promise`\<`void`\>

Defined in: [packages/site-api/src/Provider.ts:424](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L424)

Receive this Provider's namespaced settings before load and whenever the
user saves a change. Providers should treat missing keys as defaults.

#### Parameters

##### \_settings

[`ProviderSettings`](/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderSettings/)

#### Returns

`Promise`\<`void`\>

***

### requirePage()

> `protected` **requirePage**(): [`SitePagePipeline`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SitePagePipeline/)

Defined in: [packages/site-api/src/Provider.ts:508](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L508)

Return the permission-filtered page pipeline. Throws when script-injection is
unavailable; use context.page directly when page enhancement is optional. This
does not create or load a document.

#### Returns

[`SitePagePipeline`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SitePagePipeline/)

***

### unload()

> **unload**(): `Promise`\<`void`\>

Defined in: [packages/site-api/src/Provider.ts:499](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L499)

Release registrations owned by this Provider instance. The default disposes
subscriptions; overrides must call super.unload(), preferably in finally so
custom cleanup failures cannot skip it. Do not retain this context for the next
activation.

#### Returns

`Promise`\<`void`\>
