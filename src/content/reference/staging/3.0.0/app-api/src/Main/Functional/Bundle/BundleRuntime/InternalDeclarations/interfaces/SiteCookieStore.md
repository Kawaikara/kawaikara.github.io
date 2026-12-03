---
title: "SiteCookieStore"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Describes the site cookie store contract."
displayPath: "Main/Functional/Bundle/BundleRuntime/InternalDeclarations"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteCookieStore.md"
symbolKind: "Interface"
---
Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/SiteContext.d.ts:99](https://github.com/fabyday/kawaikara/blob/549a353/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/SiteContext.d.ts#L99)

Describes the site cookie store contract.

## Methods

### clear()

> **clear**(`options`): `Promise`\<`number`\>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/SiteContext.d.ts:107](https://github.com/fabyday/kawaikara/blob/549a353/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/SiteContext.d.ts#L107)

Remove cookies in the requested domain scope, optionally limited to names, and
return the removal count. Omitted names includes all cookies in that scope. This
does not clear localStorage or other site data.

#### Parameters

##### options

[`SiteCookieClearOptions`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteCookieClearOptions/)

#### Returns

`Promise`\<`number`\>

### list()

> **list**(`options`): `Promise`\<readonly [`SiteCookieMetadata`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteCookieMetadata/)[]\>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/SiteContext.d.ts:101](https://github.com/fabyday/kawaikara/blob/549a353/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/SiteContext.d.ts#L101)

Returns cookie names and domains only. Cookie values are never exposed.

#### Parameters

##### options

[`SiteCookieQuery`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteCookieQuery/)

#### Returns

`Promise`\<readonly [`SiteCookieMetadata`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteCookieMetadata/)[]\>
