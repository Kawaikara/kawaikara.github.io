---
title: "SocialManager"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "App-scoped entry point for community links, live status, and social presence."
displayPath: "Main/Manager/SocialManager"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Manager/SocialManager/classes/SocialManager.md"
symbolKind: "Class"
---
Defined in: [src/Main/Manager/SocialManager.ts:14](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/SocialManager.ts#L14)

App-scoped entry point for community links, live status, and social presence.

## Constructors

### Constructor

> **new SocialManager**(`getLocale?`): `SocialManager`

Defined in: [src/Main/Manager/SocialManager.ts:23](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/SocialManager.ts#L23)

Resolves language when publishing activity rather than capturing startup preferences.

#### Parameters

##### getLocale?

() => [`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)

#### Returns

`SocialManager`

## Properties

### presence

> `private` `readonly` **presence**: [`DiscordPresence`](/api/staging/3.0.0/app/Main/Functional/Social/DiscordPresence/interfaces/DiscordPresence/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Social/DiscordPresence/interfaces/DiscordPresence/"><code>DiscordPresence</code></a></span>

Defined in: [src/Main/Manager/SocialManager.ts:20](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/SocialManager.ts#L20)

Owns the active Discord connection for this application session.

### youtubeStatus

> `private` `readonly` **youtubeStatus**: () => `Promise`\<[`DeveloperYouTubeStatus`](/api/staging/3.0.0/app/Common/IPC/interfaces/DeveloperYouTubeStatus/)\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/DeveloperYouTubeStatus/"><code>() =&gt; Promise&lt;DeveloperYouTubeStatus&gt;</code></a></span>

Defined in: [src/Main/Manager/SocialManager.ts:16](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/SocialManager.ts#L16)

Cached channel lookup shared by all Views.

#### Returns

`Promise`\<[`DeveloperYouTubeStatus`](/api/staging/3.0.0/app/Common/IPC/interfaces/DeveloperYouTubeStatus/)\>

## Methods

### dispose()

> **dispose**(): `Promise`\<`void`\>

Defined in: [src/Main/Manager/SocialManager.ts:49](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/SocialManager.ts#L49)

Clears activity and releases social integration resources on shutdown.

#### Returns

`Promise`\<`void`\>

***

### getDeveloperYouTubeStatus()

> **getDeveloperYouTubeStatus**(): `Promise`\<[`DeveloperYouTubeStatus`](/api/staging/3.0.0/app/Common/IPC/interfaces/DeveloperYouTubeStatus/)\>

Defined in: [src/Main/Manager/SocialManager.ts:44](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/SocialManager.ts#L44)

Returns the developer channel's cached or refreshed live state.

#### Returns

`Promise`\<[`DeveloperYouTubeStatus`](/api/staging/3.0.0/app/Common/IPC/interfaces/DeveloperYouTubeStatus/)\>

***

### openLink()

> **openLink**(`id`): `Promise`\<`void`\>

Defined in: [src/Main/Manager/SocialManager.ts:39](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/SocialManager.ts#L39)

Opens a fixed project/community destination requested by a View.

#### Parameters

##### id

[`ApplicationLinkId`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLinkId/)

#### Returns

`Promise`\<`void`\>

***

### start()

> **start**(): `Promise`\<`void`\>

Defined in: [src/Main/Manager/SocialManager.ts:28](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Manager/SocialManager.ts#L28)

Starts enabled social integrations after application initialization.

#### Returns

`Promise`\<`void`\>
