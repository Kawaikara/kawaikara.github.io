---
title: "Abstract Class: AbstractUrlProvider"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Provider"
description: "Defined in: packages/site-api/src/Provider.ts:499"
displayPath: "Provider"
section: "site-api"
sourceRef: "8d72d56"
sourcePath: "packages/site-api/src/Provider/classes/AbstractUrlProvider.md"
symbolKind: "Reference"
---
Standard URL-backed Provider lifecycle with application-owned page hooks.

## Extends

- [`AbstractProvider`](/api/staging/3.0.0/site-api/Provider/classes/AbstractProvider/)

## Constructors

### Constructor

> **new AbstractUrlProvider**(`context`): `AbstractUrlProvider`

Defined in: [packages/site-api/src/Provider.ts:504](https://github.com/fabyday/kawaikara/blob/8d72d56/Provider.ts#L504)

Creates an instance of AbstractUrlProvider.

#### Parameters

##### context

[`SiteContext`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteContext/)

#### Returns

`AbstractUrlProvider`

#### Overrides

[`AbstractProvider`](/api/staging/3.0.0/site-api/Provider/classes/AbstractProvider/).[`constructor`](/api/staging/3.0.0/site-api/Provider/classes/AbstractProvider/#constructor)

## Properties

### context

> `protected` `readonly` **context**: [`SiteContext`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteContext/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/SiteContext/interfaces/SiteContext/"><code>SiteContext</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:389](https://github.com/fabyday/kawaikara/blob/8d72d56/Provider.ts#L389)

The context value.

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/site-api/Provider/classes/AbstractProvider/).[`context`](/api/staging/3.0.0/site-api/Provider/classes/AbstractProvider/#context)

### subscriptions

> `protected` `readonly` **subscriptions**: [`DisposableStore`](/api/staging/3.0.0/site-api/Disposable/classes/DisposableStore/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Disposable/classes/DisposableStore/"><code>DisposableStore</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:384](https://github.com/fabyday/kawaikara/blob/8d72d56/Provider.ts#L384)

The subscriptions value.

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/site-api/Provider/classes/AbstractProvider/).[`subscriptions`](/api/staging/3.0.0/site-api/Provider/classes/AbstractProvider/#subscriptions)

***

### url

> `abstract` `protected` `readonly` **url**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:501](https://github.com/fabyday/kawaikara/blob/8d72d56/Provider.ts#L501)

The URL value.

## Methods

### afterLoad()

> `protected` **afterLoad**(): `Promise`\<`void`\>

Defined in: [packages/site-api/src/Provider.ts:533](https://github.com/fabyday/kawaikara/blob/8d72d56/Provider.ts#L533)

Performs the after load operation.

#### Returns

`Promise`\<`void`\>

***

### allowNavigation()

> **allowNavigation**(`_url`): `boolean`

Defined in: [packages/site-api/src/Provider.ts:423](https://github.com/fabyday/kawaikara/blob/8d72d56/Provider.ts#L423)

Block a main-frame navigation before Electron commits it.

#### Parameters

##### \_url

`string`

#### Returns

`boolean`

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/site-api/Provider/classes/AbstractProvider/).[`allowNavigation`](/api/staging/3.0.0/site-api/Provider/classes/AbstractProvider/#allownavigation)

***

### allowPictureInPicture()

> **allowPictureInPicture**(`_url`): `boolean`

Defined in: [packages/site-api/src/Provider.ts:457](https://github.com/fabyday/kawaikara/blob/8d72d56/Provider.ts#L457)

Decide whether PiP may start for the current page URL.

#### Parameters

##### \_url

`string`

#### Returns

`boolean`

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/site-api/Provider/classes/AbstractProvider/).[`allowPictureInPicture`](/api/staging/3.0.0/site-api/Provider/classes/AbstractProvider/#allowpictureinpicture)

***

### beforeLoad()

> `protected` **beforeLoad**(): `Promise`\<`void`\>

Defined in: [packages/site-api/src/Provider.ts:530](https://github.com/fabyday/kawaikara/blob/8d72d56/Provider.ts#L530)

Performs the before load operation.

#### Returns

`Promise`\<`void`\>

***

### createPictureInPictureSubtitleController()

> **createPictureInPictureSubtitleController**(`session`): [`PictureInPictureSubtitleController`](/api/staging/3.0.0/site-api/PictureInPictureSubtitles/interfaces/PictureInPictureSubtitleController/) \| `Promise`\<[`PictureInPictureSubtitleController`](/api/staging/3.0.0/site-api/PictureInPictureSubtitles/interfaces/PictureInPictureSubtitleController/) \| `undefined`\> \| `undefined`

Defined in: [packages/site-api/src/Provider.ts:466](https://github.com/fabyday/kawaikara/blob/8d72d56/Provider.ts#L466)

Override for site-specific caption targets or arbitrary subtitle logic.
The App applies the common preference and disposes this adapter on exit,
failed entry, navigation, or player replacement. Returning undefined opts out.

#### Parameters

##### session

[`ProviderPictureInPictureSession`](/api/staging/3.0.0/site-api/PictureInPictureSubtitles/interfaces/ProviderPictureInPictureSession/)

#### Returns

[`PictureInPictureSubtitleController`](/api/staging/3.0.0/site-api/PictureInPictureSubtitles/interfaces/PictureInPictureSubtitleController/) \| `Promise`\<[`PictureInPictureSubtitleController`](/api/staging/3.0.0/site-api/PictureInPictureSubtitles/interfaces/PictureInPictureSubtitleController/) \| `undefined`\> \| `undefined`

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/site-api/Provider/classes/AbstractProvider/).[`createPictureInPictureSubtitleController`](/api/staging/3.0.0/site-api/Provider/classes/AbstractProvider/#createpictureinpicturesubtitlecontroller)

***

### getShortFormVideoPublisher()

> **getShortFormVideoPublisher**(): `Promise`\<[`ShortFormVideoPublisher`](/api/staging/3.0.0/site-api/ShortFormVideo/interfaces/ShortFormVideoPublisher/) \| `undefined`\>

Defined in: [packages/site-api/src/Provider.ts:416](https://github.com/fabyday/kawaikara/blob/8d72d56/Provider.ts#L416)

Resolve the active short video's publisher for the standard quick-ban action.

#### Returns

`Promise`\<[`ShortFormVideoPublisher`](/api/staging/3.0.0/site-api/ShortFormVideo/interfaces/ShortFormVideoPublisher/) \| `undefined`\>

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/site-api/Provider/classes/AbstractProvider/).[`getShortFormVideoPublisher`](/api/staging/3.0.0/site-api/Provider/classes/AbstractProvider/#getshortformvideopublisher)

***

### getSpaceKeyAction()

> **getSpaceKeyAction**(`_url`): `string` \| `undefined`

Defined in: [packages/site-api/src/Provider.ts:452](https://github.com/fabyday/kawaikara/blob/8d72d56/Provider.ts#L452)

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

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/site-api/Provider/classes/AbstractProvider/).[`getSpaceKeyAction`](/api/staging/3.0.0/site-api/Provider/classes/AbstractProvider/#getspacekeyaction)

***

### getTabNavigationPolicy()

> **getTabNavigationPolicy**(`_url`): `"menu"` \| `"controls"`

Defined in: [packages/site-api/src/Provider.ts:440](https://github.com/fabyday/kawaikara/blob/8d72d56/Provider.ts#L440)

Selects Tab ownership for the current URL. Controls preserves native control traversal;
menu gives Kawaikara's menu shortcut priority over non-editable player controls.
Text editing and explicit Escape release remain App-owned safety rules.
Called synchronously on input: keep this pure and inexpensive. Older bundles default to controls.

#### Parameters

##### \_url

`string`

#### Returns

`"menu"` \| `"controls"`

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/site-api/Provider/classes/AbstractProvider/).[`getTabNavigationPolicy`](/api/staging/3.0.0/site-api/Provider/classes/AbstractProvider/#gettabnavigationpolicy)

***

### load()

> **load**(): `Promise`\<`void`\>

Defined in: [packages/site-api/src/Provider.ts:509](https://github.com/fabyday/kawaikara/blob/8d72d56/Provider.ts#L509)

Loads the operation.

#### Returns

`Promise`\<`void`\>

#### Overrides

[`AbstractProvider`](/api/staging/3.0.0/site-api/Provider/classes/AbstractProvider/).[`load`](/api/staging/3.0.0/site-api/Provider/classes/AbstractProvider/#load)

***

### onAction()

> **onAction**(`_action`): `Promise`\<`boolean`\>

Defined in: [packages/site-api/src/Provider.ts:405](https://github.com/fabyday/kawaikara/blob/8d72d56/Provider.ts#L405)

Handle an action URL created with context.actions.createUrl().

#### Parameters

##### \_action

`string`

#### Returns

`Promise`\<`boolean`\>

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/site-api/Provider/classes/AbstractProvider/).[`onAction`](/api/staging/3.0.0/site-api/Provider/classes/AbstractProvider/#onaction)

***

### onBeforeRequest()

> **onBeforeRequest**(`_details`): [`SiteRequestRedirect`](/api/staging/3.0.0/site-api/Provider/interfaces/SiteRequestRedirect/) \| `undefined`

Defined in: [packages/site-api/src/Provider.ts:428](https://github.com/fabyday/kawaikara/blob/8d72d56/Provider.ts#L428)

Optionally cancel or redirect a network request before it is sent.

#### Parameters

##### \_details

[`SiteRequestDetails`](/api/staging/3.0.0/site-api/Provider/interfaces/SiteRequestDetails/)

#### Returns

[`SiteRequestRedirect`](/api/staging/3.0.0/site-api/Provider/interfaces/SiteRequestRedirect/) \| `undefined`

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/site-api/Provider/classes/AbstractProvider/).[`onBeforeRequest`](/api/staging/3.0.0/site-api/Provider/classes/AbstractProvider/#onbeforerequest)

***

### onBeforeSendHeaders()

> **onBeforeSendHeaders**(`_details`): [`SiteRequestHeaders`](/api/staging/3.0.0/site-api/Provider/type-aliases/SiteRequestHeaders/) \| `undefined`

Defined in: [packages/site-api/src/Provider.ts:476](https://github.com/fabyday/kawaikara/blob/8d72d56/Provider.ts#L476)

Optionally replace request headers for the current site.

#### Parameters

##### \_details

[`SiteRequestDetails`](/api/staging/3.0.0/site-api/Provider/interfaces/SiteRequestDetails/)

#### Returns

[`SiteRequestHeaders`](/api/staging/3.0.0/site-api/Provider/type-aliases/SiteRequestHeaders/) \| `undefined`

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/site-api/Provider/classes/AbstractProvider/).[`onBeforeSendHeaders`](/api/staging/3.0.0/site-api/Provider/classes/AbstractProvider/#onbeforesendheaders)

***

### onNewWindow()

> **onNewWindow**(`url`): [`NewWindowPolicy`](/api/staging/3.0.0/site-api/SiteContext/type-aliases/NewWindowPolicy/)

Defined in: [packages/site-api/src/Provider.ts:396](https://github.com/fabyday/kawaikara/blob/8d72d56/Provider.ts#L396)

Decide how a target=_blank/window.open navigation should be handled.

#### Parameters

##### url

`string`

#### Returns

[`NewWindowPolicy`](/api/staging/3.0.0/site-api/SiteContext/type-aliases/NewWindowPolicy/)

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/site-api/Provider/classes/AbstractProvider/).[`onNewWindow`](/api/staging/3.0.0/site-api/Provider/classes/AbstractProvider/#onnewwindow)

***

### onSettingsChanged()

> **onSettingsChanged**(`_settings`): `Promise`\<`void`\>

Defined in: [packages/site-api/src/Provider.ts:413](https://github.com/fabyday/kawaikara/blob/8d72d56/Provider.ts#L413)

Receive this Provider's namespaced settings before load and whenever the
user saves a change. Providers should treat missing keys as defaults.

#### Parameters

##### \_settings

[`ProviderSettings`](/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderSettings/)

#### Returns

`Promise`\<`void`\>

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/site-api/Provider/classes/AbstractProvider/).[`onSettingsChanged`](/api/staging/3.0.0/site-api/Provider/classes/AbstractProvider/#onsettingschanged)

***

### requirePage()

> `protected` **requirePage**(): [`SitePagePipeline`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SitePagePipeline/)

Defined in: [packages/site-api/src/Provider.ts:488](https://github.com/fabyday/kawaikara/blob/8d72d56/Provider.ts#L488)

Performs the require page operation.

#### Returns

[`SitePagePipeline`](/api/staging/3.0.0/site-api/SiteContext/interfaces/SitePagePipeline/)

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/site-api/Provider/classes/AbstractProvider/).[`requirePage`](/api/staging/3.0.0/site-api/Provider/classes/AbstractProvider/#requirepage)

***

### unload()

> **unload**(): `Promise`\<`void`\>

Defined in: [packages/site-api/src/Provider.ts:483](https://github.com/fabyday/kawaikara/blob/8d72d56/Provider.ts#L483)

Performs the unload operation.

#### Returns

`Promise`\<`void`\>

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/site-api/Provider/classes/AbstractProvider/).[`unload`](/api/staging/3.0.0/site-api/Provider/classes/AbstractProvider/#unload)
