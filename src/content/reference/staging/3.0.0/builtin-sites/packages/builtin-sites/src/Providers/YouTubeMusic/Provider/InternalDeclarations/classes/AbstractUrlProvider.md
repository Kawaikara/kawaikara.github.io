---
title: "AbstractUrlProvider"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Built-in Sites · Providers"
description: "Standard URL-backed Provider lifecycle with application-owned page hooks."
displayPath: "Providers/YouTubeMusic/Provider/InternalDeclarations"
section: "builtin-sites"
sourceRef: "5170c4d"
sourcePath: "packages/builtin-sites/src/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider.md"
symbolKind: "Class"
---
Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:370](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L370)

Standard URL-backed Provider lifecycle with application-owned page hooks.

## Extends

- [`AbstractProvider`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractProvider/)

## Extended by

- [`AppleMusicProvider`](/api/staging/3.0.0/builtin-sites/Providers/AppleMusic/Provider/classes/AppleMusicProvider/)
- [`AppleTvProvider`](/api/staging/3.0.0/builtin-sites/Providers/AppleTv/Provider/classes/AppleTvProvider/)
- [`ChzzkProvider`](/api/staging/3.0.0/builtin-sites/Providers/Chzzk/Provider/classes/ChzzkProvider/)
- [`CoupangPlayProvider`](/api/staging/3.0.0/builtin-sites/Providers/CoupangPlay/Provider/classes/CoupangPlayProvider/)
- [`CrunchyrollProvider`](/api/staging/3.0.0/builtin-sites/Providers/Crunchyroll/Provider/classes/CrunchyrollProvider/)
- [`DisneyPlusProvider`](/api/staging/3.0.0/builtin-sites/Providers/DisneyPlus/Provider/classes/DisneyPlusProvider/)
- [`LaftelProvider`](/api/staging/3.0.0/builtin-sites/Providers/Laftel/Provider/classes/LaftelProvider/)
- [`NetflixProvider`](/api/staging/3.0.0/builtin-sites/Providers/Netflix/Provider/classes/NetflixProvider/)
- [`PrimeVideoProvider`](/api/staging/3.0.0/builtin-sites/Providers/PrimeVideo/Provider/classes/PrimeVideoProvider/)
- [`RidiBooksProvider`](/api/staging/3.0.0/builtin-sites/Providers/RidiBooks/Provider/classes/RidiBooksProvider/)
- [`SpotifyProvider`](/api/staging/3.0.0/builtin-sites/Providers/Spotify/Provider/classes/SpotifyProvider/)
- [`TvingProvider`](/api/staging/3.0.0/builtin-sites/Providers/Tving/Provider/classes/TvingProvider/)
- [`TwitchProvider`](/api/staging/3.0.0/builtin-sites/Providers/Twitch/Provider/classes/TwitchProvider/)
- [`WatchaProvider`](/api/staging/3.0.0/builtin-sites/Providers/Watcha/Provider/classes/WatchaProvider/)
- [`WavveProvider`](/api/staging/3.0.0/builtin-sites/Providers/Wavve/Provider/classes/WavveProvider/)
- [`YouTubeProvider`](/api/staging/3.0.0/builtin-sites/Providers/YouTube/Provider/classes/YouTubeProvider/)
- [`YouTubeMusicProvider`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/classes/YouTubeMusicProvider/)

## Constructors

### Constructor

> **new AbstractUrlProvider**(`context`): `AbstractUrlProvider`

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:374](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L374)

Creates an instance of AbstractUrlProvider.

#### Parameters

##### context

[`SiteContext`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SiteContext/)

#### Returns

`AbstractUrlProvider`

#### Overrides

[`AbstractProvider`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractProvider/).[`constructor`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractProvider/#constructor)

## Properties

### context

> `protected` `readonly` **context**: [`SiteContext`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SiteContext/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SiteContext/"><code>SiteContext</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:301](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L301)

The context value.

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractProvider/).[`context`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractProvider/#context)

### subscriptions

> `protected` `readonly` **subscriptions**: [`DisposableStore`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/DisposableStore/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/DisposableStore/"><code>DisposableStore</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:303](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L303)

The subscriptions value.

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractProvider/).[`subscriptions`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractProvider/#subscriptions)

***

### url

> `abstract` `protected` `readonly` **url**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:372](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L372)

The URL value.

## Methods

### afterLoad()

> `protected` **afterLoad**(): `Promise`\<`void`\>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:400](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L400)

Reconcile the current document after a page lifecycle signal. With a page
pipeline, load() registers this hook for both dom-ready and did-finish-load and
invokes it again after loadURL resolves. It can run several times for one
navigation; make changes idempotent and avoid accumulating listeners. It is not
a signal for every SPA route change, nor proof that a player has appeared.
Without script-injection, this base class does not invoke the hook.

#### Returns

`Promise`\<`void`\>

#### See

AbstractUrlProvider.load

***

### allowNavigation()

> **allowNavigation**(`_url`): `boolean`

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:326](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L326)

Block a main-frame navigation before Electron commits it.

#### Parameters

##### \_url

`string`

#### Returns

`boolean`

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractProvider/).[`allowNavigation`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractProvider/#allownavigation)

***

### allowPictureInPicture()

> **allowPictureInPicture**(`_url`): `boolean`

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:346](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L346)

Decide whether PiP may start for the current page URL.

#### Parameters

##### \_url

`string`

#### Returns

`boolean`

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractProvider/).[`allowPictureInPicture`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractProvider/#allowpictureinpicture)

***

### beforeLoad()

> `protected` **beforeLoad**(): `Promise`\<`void`\>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:390](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L390)

Prepare this instance before navigation starts. AbstractUrlProvider.load()
awaits this hook before registering afterLoad listeners or calling
viewer.loadURL(). Register disposable injections here; the destination DOM is
not ready yet. A rejection prevents that navigation.

#### Returns

`Promise`\<`void`\>

#### See

AbstractUrlProvider.load

***

### createPictureInPictureSubtitleController()

> **createPictureInPictureSubtitleController**(`session`): [`PictureInPictureSubtitleController`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/PictureInPictureSubtitleController/) \| `Promise`\<[`PictureInPictureSubtitleController`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/PictureInPictureSubtitleController/) \| `undefined`\> \| `undefined`

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:352](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L352)

Override for site-specific caption targets or arbitrary subtitle logic.
The App applies the common preference and disposes this adapter on exit,
failed entry, navigation, or player replacement. Returning undefined opts out.

#### Parameters

##### session

[`ProviderPictureInPictureSession`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ProviderPictureInPictureSession/)

#### Returns

[`PictureInPictureSubtitleController`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/PictureInPictureSubtitleController/) \| `Promise`\<[`PictureInPictureSubtitleController`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/PictureInPictureSubtitleController/) \| `undefined`\> \| `undefined`

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractProvider/).[`createPictureInPictureSubtitleController`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractProvider/#createpictureinpicturesubtitlecontroller)

***

### getShortFormVideoPublisher()

> **getShortFormVideoPublisher**(): `Promise`\<[`ShortFormVideoPublisher`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ShortFormVideoPublisher/) \| `undefined`\>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:324](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L324)

Resolve the active short video's publisher for the standard quick-ban action.

#### Returns

`Promise`\<[`ShortFormVideoPublisher`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ShortFormVideoPublisher/) \| `undefined`\>

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractProvider/).[`getShortFormVideoPublisher`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractProvider/#getshortformvideopublisher)

***

### getSpaceKeyAction()

> **getSpaceKeyAction**(`_url`): `string` \| `undefined`

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:344](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L344)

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

[`AbstractProvider`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractProvider/).[`getSpaceKeyAction`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractProvider/#getspacekeyaction)

***

### getTabNavigationPolicy()

> **getTabNavigationPolicy**(`_url`): `"menu"` \| `"controls"`

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:335](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L335)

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

[`AbstractProvider`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractProvider/).[`getTabNavigationPolicy`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractProvider/#gettabnavigationpolicy)

***

### load()

> **load**(): `Promise`\<`void`\>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:382](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L382)

Await beforeLoad(), register page lifecycle callbacks, then navigate to url.
With a page pipeline, afterLoad() also runs after successful navigation.
ERR_ABORTED ends this call without that final callback; other navigation errors
propagate. Event callbacks may already have run. Repeated calls on one instance
would add listeners again; normal reuse belongs to a new activation.

#### Returns

`Promise`\<`void`\>

#### Overrides

[`AbstractProvider`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractProvider/).[`load`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractProvider/#load)

***

### onAction()

> **onAction**(`_action`): `Promise`\<`boolean`\>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:317](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L317)

Handle an action URL created with context.actions.createUrl().

#### Parameters

##### \_action

`string`

#### Returns

`Promise`\<`boolean`\>

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractProvider/).[`onAction`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractProvider/#onaction)

***

### onBeforeRequest()

> **onBeforeRequest**(`_details`): [`SiteRequestRedirect`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SiteRequestRedirect/) \| `undefined`

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:328](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L328)

Optionally cancel or redirect a network request before it is sent.

#### Parameters

##### \_details

[`SiteRequestDetails`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SiteRequestDetails/)

#### Returns

[`SiteRequestRedirect`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SiteRequestRedirect/) \| `undefined`

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractProvider/).[`onBeforeRequest`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractProvider/#onbeforerequest)

***

### onBeforeSendHeaders()

> **onBeforeSendHeaders**(`_details`): [`SiteRequestHeaders`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/SiteRequestHeaders/) \| `undefined`

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:354](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L354)

Optionally replace request headers for the current site.

#### Parameters

##### \_details

[`SiteRequestDetails`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SiteRequestDetails/)

#### Returns

[`SiteRequestHeaders`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/SiteRequestHeaders/) \| `undefined`

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractProvider/).[`onBeforeSendHeaders`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractProvider/#onbeforesendheaders)

***

### onNewWindow()

> **onNewWindow**(`url`): [`NewWindowPolicy`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/NewWindowPolicy/)

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:315](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L315)

Decide how a target=_blank/window.open navigation should be handled.

#### Parameters

##### url

`string`

#### Returns

[`NewWindowPolicy`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/NewWindowPolicy/)

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractProvider/).[`onNewWindow`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractProvider/#onnewwindow)

***

### onSettingsChanged()

> **onSettingsChanged**(`_settings`): `Promise`\<`void`\>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:322](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L322)

Receive this Provider's namespaced settings before load and whenever the
user saves a change. Providers should treat missing keys as defaults.

#### Parameters

##### \_settings

[`ProviderSettings`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/ProviderSettings/)

#### Returns

`Promise`\<`void`\>

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractProvider/).[`onSettingsChanged`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractProvider/#onsettingschanged)

***

### requirePage()

> `protected` **requirePage**(): [`SitePagePipeline`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SitePagePipeline/)

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:367](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L367)

Return the permission-filtered page pipeline. Throws when script-injection is
unavailable; use context.page directly when page enhancement is optional. This
does not create or load a document.

#### Returns

[`SitePagePipeline`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SitePagePipeline/)

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractProvider/).[`requirePage`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractProvider/#requirepage)

***

### unload()

> **unload**(): `Promise`\<`void`\>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:361](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L361)

Release registrations owned by this Provider instance. The default disposes
subscriptions; overrides must call super.unload(), preferably in finally so
custom cleanup failures cannot skip it. Do not retain this context for the next
activation.

#### Returns

`Promise`\<`void`\>

#### Inherited from

[`AbstractProvider`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractProvider/).[`unload`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractProvider/#unload)
