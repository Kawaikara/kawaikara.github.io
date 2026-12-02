---
title: "ProviderManifestDescriptors"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Plugin"
description: "설치·탐색 단계에서 읽는 Provider의 정적 descriptor 묶음입니다."
displayPath: "Plugin"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/Plugin/type-aliases/ProviderManifestDescriptors.md"
symbolKind: "Type Alias"
---
> **ProviderManifestDescriptors** = `Partial`\<`Omit`\<[`ProviderMetadata`](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/ProviderMetadata/), `"id"` \| `"title"` \| `"description"` \| `"permissions"` \| `"menu"` \| `"shortcut"` \| `"pictureInPicture"` \| `"settings"`\>\> & `object`

정의 위치: [packages/site-api/src/Plugin.ts:247](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L247)

설치·탐색 단계에서 읽는 Provider의 정적 descriptor 묶음입니다.

## Type Declaration

### menu

> `readonly` **menu**: `NonNullable`\<[`ProviderDecoratorMetadata`](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderDecoratorMetadata/)\[`"menu"`\]\>

앱 메뉴의 표시 위치·아이콘·패널 설정입니다.

### pictureInPicture?

> `readonly` `optional` **pictureInPicture?**: [`ProviderManifestPictureInPictureDescriptor`](/api/staging/3.0.0/site-api/i18n/ko/Plugin/interfaces/ProviderManifestPictureInPictureDescriptor/)

공용 PiP action을 표시합니다. 선택자와 실행 정책은 코드에서 정의합니다.

### shortcut?

> `readonly` `optional` **shortcut?**: [`ProviderDecoratorMetadata`](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderDecoratorMetadata/)\[`"shortcut"`\]

Provider 열기 및 Provider action의 단축키 설정입니다.
