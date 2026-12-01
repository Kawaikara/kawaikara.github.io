---
title: "DiscordPresence"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Defined in: src/Main/Functional/Social/DiscordPresence.ts:8"
displayPath: "Main/Functional/Social/DiscordPresence"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Main/Functional/Social/DiscordPresence/interfaces/DiscordPresence.md"
symbolKind: "Interface"
---
Lifecycle owned by SocialManager; no RPC client is exposed to Views.

## Methods

### dispose()

> **dispose**(): `Promise`\<`void`\>

Defined in: [src/Main/Functional/Social/DiscordPresence.ts:12](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/Functional/Social/DiscordPresence.ts#L12)

Clears activity and destroys the current client, including pending logins.

#### Returns

`Promise`\<`void`\>

### start()

> **start**(`clientId`): `Promise`\<`void`\>

Defined in: [src/Main/Functional/Social/DiscordPresence.ts:10](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/Functional/Social/DiscordPresence.ts#L10)

Connects once and shares a pending login between callers.

#### Parameters

##### clientId

`string`

#### Returns

`Promise`\<`void`\>
