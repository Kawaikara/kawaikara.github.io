---
title: "NetflixProvider"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Built-in Sites · Providers"
description: "Defined in: packages/builtin-sites/src/Providers/Netflix/Provider.ts:14"
displayPath: "Providers/Netflix/Provider"
section: "builtin-sites"
sourceRef: "8d72d56"
sourcePath: "packages/builtin-sites/src/Providers/Netflix/Provider/classes/NetflixProvider.md"
symbolKind: "Class"
---
Implements the Netflix site provider.

## Extends

- [`AbstractUrlProvider`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/)

## Constructors

### Constructor

> **new NetflixProvider**(`context`): `NetflixProvider`

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:354](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L354)

Creates an instance of AbstractUrlProvider.

#### Parameters

##### context

[`SiteContext`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SiteContext/)

#### Returns

`NetflixProvider`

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

### loginFlow?

> `private` `optional` **loginFlow?**: [`SiteExternalLoginFlow`](/api/staging/3.0.0/builtin-sites/Providers/Watcha/Provider/InternalDeclarations/interfaces/SiteExternalLoginFlow/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/builtin-sites/Providers/Watcha/Provider/InternalDeclarations/interfaces/SiteExternalLoginFlow/"><code>SiteExternalLoginFlow</code></a></span>

Defined in: [packages/builtin-sites/src/Providers/Netflix/Provider.ts:32](https://github.com/fabyday/kawaikara/blob/8d72d56/Providers/Netflix/Provider.ts#L32)

The login flow value.

***

### loginNavigationBlocked

> `private` **loginNavigationBlocked**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `false`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [packages/builtin-sites/src/Providers/Netflix/Provider.ts:34](https://github.com/fabyday/kawaikara/blob/8d72d56/Providers/Netflix/Provider.ts#L34)

Whether Netflix redirected the stored Session to its blocked login page.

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

> `protected` `readonly` **url**: `"https://www.netflix.com/"` = `'https://www.netflix.com/'`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;https://www.netflix.com/&quot;</code></span>

Defined in: [packages/builtin-sites/src/Providers/Netflix/Provider.ts:16](https://github.com/fabyday/kawaikara/blob/8d72d56/Providers/Netflix/Provider.ts#L16)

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

> **allowNavigation**(`url`): `boolean`

Defined in: [packages/builtin-sites/src/Providers/Netflix/Provider.ts:118](https://github.com/fabyday/kawaikara/blob/8d72d56/Providers/Netflix/Provider.ts#L118)

Performs the allow navigation operation.

#### Parameters

##### url

`string`

#### Returns

`boolean`

#### Overrides

[`AbstractUrlProvider`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/).[`allowNavigation`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/#allownavigation)

***

### allowPictureInPicture()

> **allowPictureInPicture**(`value`): `boolean`

Defined in: [packages/builtin-sites/src/Providers/Netflix/Provider.ts:135](https://github.com/fabyday/kawaikara/blob/8d72d56/Providers/Netflix/Provider.ts#L135)

Allows PiP only on an actual playback route.

#### Parameters

##### value

`string`

#### Returns

`boolean`

#### Overrides

[`AbstractUrlProvider`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/).[`allowPictureInPicture`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/#allowpictureinpicture)

***

### beforeLoad()

> `protected` **beforeLoad**(): `Promise`\<`void`\>

Defined in: [packages/builtin-sites/src/Providers/Netflix/Provider.ts:70](https://github.com/fabyday/kawaikara/blob/8d72d56/Providers/Netflix/Provider.ts#L70)

Performs the before load operation.

#### Returns

`Promise`\<`void`\>

#### Overrides

[`AbstractUrlProvider`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/).[`beforeLoad`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/#beforeload)

***

### createPictureInPictureSubtitleController()

> **createPictureInPictureSubtitleController**(`session`): [`PictureInPictureSubtitleController`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/PictureInPictureSubtitleController/)

Defined in: [packages/builtin-sites/src/Providers/Netflix/Provider.ts:19](https://github.com/fabyday/kawaikara/blob/8d72d56/Providers/Netflix/Provider.ts#L19)

Configure this player's captions through the shared, reversible PiP API.

#### Parameters

##### session

[`ProviderPictureInPictureSession`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ProviderPictureInPictureSession/)

#### Returns

[`PictureInPictureSubtitleController`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/PictureInPictureSubtitleController/)

#### Overrides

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

> **getSpaceKeyAction**(`url`): `string` \| `undefined`

Defined in: [packages/builtin-sites/src/Providers/Netflix/Provider.ts:125](https://github.com/fabyday/kawaikara/blob/8d72d56/Providers/Netflix/Provider.ts#L125)

Space always means playback on watch routes, regardless of the last clicked control.

#### Parameters

##### url

`string`

#### Returns

`string` \| `undefined`

#### Overrides

[`AbstractUrlProvider`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/).[`getSpaceKeyAction`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/#getspacekeyaction)

***

### getTabNavigationPolicy()

> **getTabNavigationPolicy**(`url`): `"menu"` \| `"controls"`

Defined in: [packages/builtin-sites/src/Providers/Netflix/Provider.ts:130](https://github.com/fabyday/kawaikara/blob/8d72d56/Providers/Netflix/Provider.ts#L130)

Player controls yield Tab to the App; login and browsing keep page traversal.

#### Parameters

##### url

`string`

#### Returns

`"menu"` \| `"controls"`

#### Overrides

[`AbstractUrlProvider`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/).[`getTabNavigationPolicy`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/#gettabnavigationpolicy)

***

### load()

> **load**(): `Promise`\<`void`\>

Defined in: [packages/builtin-sites/src/Providers/Netflix/Provider.ts:37](https://github.com/fabyday/kawaikara/blob/8d72d56/Providers/Netflix/Provider.ts#L37)

Loads Netflix, recovering an expired stored login Session once.

#### Returns

`Promise`\<`void`\>

#### Overrides

[`AbstractUrlProvider`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/).[`load`](/api/staging/3.0.0/builtin-sites/Providers/YouTubeMusic/Provider/InternalDeclarations/classes/AbstractUrlProvider/#load)

***

### onAction()

> **onAction**(`action`): `Promise`\<`boolean`\>

Defined in: [packages/builtin-sites/src/Providers/Netflix/Provider.ts:104](https://github.com/fabyday/kawaikara/blob/8d72d56/Providers/Netflix/Provider.ts#L104)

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

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts:304](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Provider.d.ts#L304)

Decide how a target=_blank/window.open navigation should be handled.

#### Parameters

##### url

`string`

#### Returns

[`NewWindowPolicy`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/NewWindowPolicy/)

#### Inherited from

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
