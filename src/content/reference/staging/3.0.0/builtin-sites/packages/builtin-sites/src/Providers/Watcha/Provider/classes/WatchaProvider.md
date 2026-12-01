---
title: "WatchaProvider"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Built-in Sites · Providers"
description: "Defined in: packages/builtin-sites/src/Providers/Watcha/Provider.ts:22"
displayPath: "Providers/Watcha/Provider"
section: "builtin-sites"
sourceRef: "8d72d56"
sourcePath: "packages/builtin-sites/src/Providers/Watcha/Provider/classes/WatchaProvider.md"
symbolKind: "Class"
---
Implements the WATCHA site provider.

## Extends

- [`AbstractUrlProvider`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/)

## Constructors

### Constructor

> **new WatchaProvider**(`context`): `WatchaProvider`

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:354](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L354)

Creates an instance of AbstractUrlProvider.

#### Parameters

##### context

[`SiteContext`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SiteContext/)

#### Returns

`WatchaProvider`

#### Inherited from

[`AbstractUrlProvider`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/).[`constructor`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/#constructor)

## Properties

### context

> `protected` `readonly` **context**: [`SiteContext`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SiteContext/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SiteContext/"><code>SiteContext</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:294](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L294)

The context value.

#### Inherited from

[`AbstractUrlProvider`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/).[`context`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/#context)

### googleLoginFlow?

> `private` `optional` **googleLoginFlow?**: [`SiteExternalLoginFlow`](/api/staging/3.0.0/builtin-sites/Providers/Watcha/Provider/InternalDeclarations/interfaces/SiteExternalLoginFlow/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/builtin-sites/Providers/Watcha/Provider/InternalDeclarations/interfaces/SiteExternalLoginFlow/"><code>SiteExternalLoginFlow</code></a></span>

Defined in: [packages/builtin-sites/src/Providers/Watcha/Provider.ts:26](https://github.com/fabyday/kawaikara/blob/8d72d56/Providers/Watcha/Provider.ts#L26)

The google login flow value.

***

### subscriptions

> `protected` `readonly` **subscriptions**: [`DisposableStore`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/DisposableStore/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/DisposableStore/"><code>DisposableStore</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:296](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L296)

The subscriptions value.

#### Inherited from

[`AbstractUrlProvider`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/).[`subscriptions`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/#subscriptions)

***

### url

> `protected` `readonly` **url**: `"https://watcha.com/"` = `'https://watcha.com/'`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;https://watcha.com/&quot;</code></span>

Defined in: [packages/builtin-sites/src/Providers/Watcha/Provider.ts:24](https://github.com/fabyday/kawaikara/blob/8d72d56/Providers/Watcha/Provider.ts#L24)

The URL value.

#### Overrides

[`AbstractUrlProvider`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/).[`url`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/#url)

## Methods

### afterLoad()

> `protected` **afterLoad**(): `Promise`\<`void`\>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:360](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L360)

Performs the after load operation.

#### Returns

`Promise`\<`void`\>

#### Inherited from

[`AbstractUrlProvider`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/).[`afterLoad`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/#afterload)

***

### allowNavigation()

> **allowNavigation**(`_url`): `boolean`

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:315](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L315)

Block a main-frame navigation before Electron commits it.

#### Parameters

##### \_url

`string`

#### Returns

`boolean`

#### Inherited from

[`AbstractUrlProvider`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/).[`allowNavigation`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/#allownavigation)

***

### allowPictureInPicture()

> **allowPictureInPicture**(`_url`): `boolean`

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:335](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L335)

Decide whether PiP may start for the current page URL.

#### Parameters

##### \_url

`string`

#### Returns

`boolean`

#### Inherited from

[`AbstractUrlProvider`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/).[`allowPictureInPicture`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/#allowpictureinpicture)

***

### beforeLoad()

> `protected` **beforeLoad**(): `Promise`\<`void`\>

Defined in: [packages/builtin-sites/src/Providers/Watcha/Provider.ts:29](https://github.com/fabyday/kawaikara/blob/8d72d56/Providers/Watcha/Provider.ts#L29)

Performs the before load operation.

#### Returns

`Promise`\<`void`\>

#### Overrides

[`AbstractUrlProvider`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/).[`beforeLoad`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/#beforeload)

***

### createPictureInPictureSubtitleController()

> **createPictureInPictureSubtitleController**(`session`): [`PictureInPictureSubtitleController`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/PictureInPictureSubtitleController/) \| `Promise`\<[`PictureInPictureSubtitleController`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/PictureInPictureSubtitleController/) \| `undefined`\> \| `undefined`

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:341](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L341)

Override for site-specific caption targets or arbitrary subtitle logic.
The App applies the common preference and disposes this adapter on exit,
failed entry, navigation, or player replacement. Returning undefined opts out.

#### Parameters

##### session

[`ProviderPictureInPictureSession`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ProviderPictureInPictureSession/)

#### Returns

[`PictureInPictureSubtitleController`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/PictureInPictureSubtitleController/) \| `Promise`\<[`PictureInPictureSubtitleController`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/PictureInPictureSubtitleController/) \| `undefined`\> \| `undefined`

#### Inherited from

[`AbstractUrlProvider`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/).[`createPictureInPictureSubtitleController`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/#createpictureinpicturesubtitlecontroller)

***

### getShortFormVideoPublisher()

> **getShortFormVideoPublisher**(): `Promise`\<[`ShortFormVideoPublisher`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ShortFormVideoPublisher/) \| `undefined`\>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:313](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L313)

Resolve the active short video's publisher for the standard quick-ban action.

#### Returns

`Promise`\<[`ShortFormVideoPublisher`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ShortFormVideoPublisher/) \| `undefined`\>

#### Inherited from

[`AbstractUrlProvider`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/).[`getShortFormVideoPublisher`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/#getshortformvideopublisher)

***

### getSpaceKeyAction()

> **getSpaceKeyAction**(`_url`): `string` \| `undefined`

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:333](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L333)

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

[`AbstractUrlProvider`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/).[`getSpaceKeyAction`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/#getspacekeyaction)

***

### getTabNavigationPolicy()

> **getTabNavigationPolicy**(`_url`): `"menu"` \| `"controls"`

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:324](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L324)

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

[`AbstractUrlProvider`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/).[`getTabNavigationPolicy`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/#gettabnavigationpolicy)

***

### load()

> **load**(): `Promise`\<`void`\>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:356](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L356)

Loads the operation.

#### Returns

`Promise`\<`void`\>

#### Inherited from

[`AbstractUrlProvider`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/).[`load`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/#load)

***

### onAction()

> **onAction**(`action`): `Promise`\<`boolean`\>

Defined in: [packages/builtin-sites/src/Providers/Watcha/Provider.ts:56](https://github.com/fabyday/kawaikara/blob/8d72d56/Providers/Watcha/Provider.ts#L56)

Handles the action.

#### Parameters

##### action

`string`

#### Returns

`Promise`\<`boolean`\>

#### Overrides

[`AbstractUrlProvider`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/).[`onAction`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/#onaction)

***

### onBeforeRequest()

> **onBeforeRequest**(`_details`): [`SiteRequestRedirect`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SiteRequestRedirect/) \| `undefined`

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:317](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L317)

Optionally cancel or redirect a network request before it is sent.

#### Parameters

##### \_details

[`SiteRequestDetails`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SiteRequestDetails/)

#### Returns

[`SiteRequestRedirect`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SiteRequestRedirect/) \| `undefined`

#### Inherited from

[`AbstractUrlProvider`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/).[`onBeforeRequest`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/#onbeforerequest)

***

### onBeforeSendHeaders()

> **onBeforeSendHeaders**(`_details`): [`SiteRequestHeaders`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/SiteRequestHeaders/) \| `undefined`

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:343](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L343)

Optionally replace request headers for the current site.

#### Parameters

##### \_details

[`SiteRequestDetails`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SiteRequestDetails/)

#### Returns

[`SiteRequestHeaders`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/SiteRequestHeaders/) \| `undefined`

#### Inherited from

[`AbstractUrlProvider`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/).[`onBeforeSendHeaders`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/#onbeforesendheaders)

***

### onNewWindow()

> **onNewWindow**(`url`): [`NewWindowPolicy`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/NewWindowPolicy/)

Defined in: [packages/builtin-sites/src/Providers/Watcha/Provider.ts:61](https://github.com/fabyday/kawaikara/blob/8d72d56/Providers/Watcha/Provider.ts#L61)

Handles the new window.

#### Parameters

##### url

`string`

#### Returns

[`NewWindowPolicy`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/NewWindowPolicy/)

#### Overrides

[`AbstractUrlProvider`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/).[`onNewWindow`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/#onnewwindow)

***

### onSettingsChanged()

> **onSettingsChanged**(`_settings`): `Promise`\<`void`\>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:311](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L311)

Receive this Provider's namespaced settings before load and whenever the
user saves a change. Providers should treat missing keys as defaults.

#### Parameters

##### \_settings

[`ProviderSettings`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/ProviderSettings/)

#### Returns

`Promise`\<`void`\>

#### Inherited from

[`AbstractUrlProvider`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/).[`onSettingsChanged`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/#onsettingschanged)

***

### requirePage()

> `protected` **requirePage**(): [`SitePagePipeline`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SitePagePipeline/)

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:347](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L347)

Performs the require page operation.

#### Returns

[`SitePagePipeline`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SitePagePipeline/)

#### Inherited from

[`AbstractUrlProvider`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/).[`requirePage`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/#requirepage)

***

### unload()

> **unload**(): `Promise`\<`void`\>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:345](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L345)

Performs the unload operation.

#### Returns

`Promise`\<`void`\>

#### Inherited from

[`AbstractUrlProvider`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/).[`unload`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/#unload)
