---
title: "ProviderLocale\\"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Locale"
description: "Describes the provider locale contract."
displayPath: "Locale"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/Locale/interfaces/ProviderLocale.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/Locale.ts:17](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Locale.ts#L17)

Describes the provider locale contract.

## Type Parameters

### Resource

`Resource` *extends* [`ProviderLocaleResource`](/api/staging/3.0.0/site-api/Locale/type-aliases/ProviderLocaleResource/)

## Methods

### resolve()

> **resolve**(`locale`, `key`, `defaultLocale?`): `string`

Defined in: [packages/site-api/src/Locale.ts:21](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Locale.ts#L21)

Resolves one message for page injection and other runtime behavior.

#### Parameters

##### locale

`string` \| `undefined`

##### key

`Extract`\<\{ \[Locale in string \| number \| symbol\]: keyof Resource\[Locale\] \}\[keyof `Resource`\]\>

##### defaultLocale?

`string`

#### Returns

`string`

### text()

> **text**(`key`): [`ProviderLocalizedText`](/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderLocalizedText/)

Defined in: [packages/site-api/src/Locale.ts:19](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Locale.ts#L19)

Returns the locale map consumed by Provider presentation descriptors.

#### Parameters

##### key

`Extract`\<\{ \[Locale in string \| number \| symbol\]: keyof Resource\[Locale\] \}\[keyof `Resource`\]\>

#### Returns

[`ProviderLocalizedText`](/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderLocalizedText/)
