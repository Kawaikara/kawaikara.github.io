---
title: "ProviderDecoratorMetadata"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Provider"
description: "코드가 소유하는 Provider descriptor입니다. 설치·탐색 메타데이터는 manifest에, 설정과 사이트별 실행 정책은 여기에 둡니다. 번역 문구는 Provider locale 리소스에서 가져옵니다."
displayPath: "Provider"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/Provider/type-aliases/ProviderDecoratorMetadata.md"
symbolKind: "Type Alias"
---
> **ProviderDecoratorMetadata** = `Partial`\<`Omit`\<[`ProviderMetadata`](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/ProviderMetadata/), `"id"` \| `"title"` \| `"description"` \| `"permissions"` \| `"menu"` \| `"shortcut"` \| `"settings"` \| `"fileDrop"` \| `"webExtension"` \| `"externalApps"` \| `"externalAppManifests"`\>\> & `object`

정의 위치: [packages/site-api/src/Provider.ts:294](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L294)

코드가 소유하는 Provider descriptor입니다. 설치·탐색 메타데이터는 manifest에, 설정과 사이트별 실행 정책은 여기에 둡니다. 번역 문구는 Provider locale 리소스에서 가져옵니다.

## Type Declaration

### menu?

> `readonly` `optional` **menu?**: `Omit`\<[`SiteMenuDescriptor`](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/SiteMenuDescriptor/), `"panels"`\> & `object`

앱 메뉴의 표시 위치·아이콘·패널 설정입니다.

#### Type Declaration

##### panels?

> `readonly` `optional` **panels?**: readonly `Omit`\<[`PluginViewPanelDescriptor`](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/PluginViewPanelDescriptor/), `"title"`\> & `object`[]

Provider 또는 Plugin이 공용 PluginView 영역에 제공할 패널 목록입니다.

### settings?

> `readonly` `optional` **settings?**: `object`

사용자에게 표시하고 저장할 설정 제어 목록입니다.

#### settings.categories

> `readonly` **categories**: readonly `Omit`\<[`ProviderSettingCategoryDescriptor`](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/ProviderSettingCategoryDescriptor/), `"title"` \| `"settings"`\> & `object`[]

표시 순서대로 나열한 설정 카테고리입니다.

### shortcut?

> `readonly` `optional` **shortcut?**: `Omit`\<[`SiteShortcutDescriptor`](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/SiteShortcutDescriptor/), `"actions"`\> & `object`

Provider 열기 및 Provider action의 단축키 설정입니다.

#### Type Declaration

##### actions?

> `readonly` `optional` **actions?**: readonly `Omit`\<[`SiteActionShortcutDescriptor`](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/SiteActionShortcutDescriptor/), `"title"`\> & `object`[]

해당 Provider가 제공하는 action 선언 목록입니다.
