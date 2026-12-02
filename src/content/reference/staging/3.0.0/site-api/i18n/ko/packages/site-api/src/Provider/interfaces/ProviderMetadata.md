---
title: "ProviderMetadata"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Provider"
description: "앱이 사용하는 Provider 식별·표시·기능·권한의 통합 메타데이터입니다."
displayPath: "Provider"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/Provider/interfaces/ProviderMetadata.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/Provider.ts:249](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L249)

앱이 사용하는 Provider 식별·표시·기능·권한의 통합 메타데이터입니다.

## Properties

### address?

> `readonly` `optional` **address?**: [`SiteAddressDescriptor`](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/SiteAddressDescriptor/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/SiteAddressDescriptor/"><code>SiteAddressDescriptor</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:282](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L282)

Provider로 연결할 주소 호스트 범위입니다.

### browserIdentity?

> `readonly` `optional` **browserIdentity?**: [`SiteBrowserIdentityOptions`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteBrowserIdentityOptions/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteBrowserIdentityOptions/"><code>SiteBrowserIdentityOptions</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:284](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L284)

앱이 Provider.load() 전에 적용할 브라우저 식별 정보입니다.

***

### description?

> `readonly` `optional` **description?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:266](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L266)

사용자에게 목적이나 사용 조건을 설명하는 선택적 문구입니다.

***

### externalAppManifests?

> `readonly` `optional` **externalAppManifests?**: `Readonly`\<`Record`\<`string`, `string`\>\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>Readonly&lt;Record&lt;string, string&gt;&gt;</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:256](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L256)

선언된 외부 앱 id별 공개 배포 manifest입니다. 데이터만 포함하며 실행 adapter를 전달하지 않습니다.

***

### externalApps?

> `readonly` `optional` **externalApps?**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:251](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L251)

이 Provider가 조회하고 호출할 수 있는 외부 앱 식별자입니다.

***

### fileDrop?

> `readonly` `optional` **fileDrop?**: [`ProviderFileDropDescriptor`](/api/staging/3.0.0/site-api/i18n/ko/DragDrop/interfaces/ProviderFileDropDescriptor/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/DragDrop/interfaces/ProviderFileDropDescriptor/"><code>ProviderFileDropDescriptor</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:260](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L260)

활성화 전에도 사용할 수 있는 manifest 기반 OS 파일 드롭 등록입니다.

***

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:262](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L262)

소유 범위에서 항목을 식별하는 안정적인 key입니다. 표시 이름과 구분하고 저장 후 임의 변경하지 마세요.

***

### isolation?

> `readonly` `optional` **isolation?**: [`SiteIsolationDescriptor`](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/SiteIsolationDescriptor/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/SiteIsolationDescriptor/"><code>SiteIsolationDescriptor</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:278](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L278)

Provider의 브라우저 Session 격리·공유 정책을 지정합니다.

***

### locale?

> `readonly` `optional` **locale?**: [`SiteLocaleDescriptor`](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/SiteLocaleDescriptor/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/SiteLocaleDescriptor/"><code>SiteLocaleDescriptor</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:276](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L276)

지원 언어와 기본 언어를 지정하는 설정입니다.

***

### menu

> `readonly` **menu**: [`SiteMenuDescriptor`](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/SiteMenuDescriptor/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/SiteMenuDescriptor/"><code>SiteMenuDescriptor</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:268](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L268)

앱 메뉴의 표시 위치·아이콘·패널 설정입니다.

***

### permissions?

> `readonly` `optional` **permissions?**: readonly [`SitePermission`](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/SitePermission/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/SitePermission/"><code>readonly SitePermission[]</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:286](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L286)

호스트에서 사용할 기능 권한 목록입니다. Provider 권한은 Bundle 범위 안에 있어야 합니다.

***

### pictureInPicture?

> `readonly` `optional` **pictureInPicture?**: [`SitePictureInPictureDescriptor`](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/SitePictureInPictureDescriptor/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/SitePictureInPictureDescriptor/"><code>SitePictureInPictureDescriptor</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:280](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L280)

통합 PiP 제공 여부와 페이지 PiP 처리 정책입니다.

***

### settings?

> `readonly` `optional` **settings?**: [`ProviderSettingsDescriptor`](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/ProviderSettingsDescriptor/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/ProviderSettingsDescriptor/"><code>ProviderSettingsDescriptor</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:272](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L272)

사용자에게 표시하고 저장할 설정 제어 목록입니다.

***

### shortcut?

> `readonly` `optional` **shortcut?**: [`SiteShortcutDescriptor`](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/SiteShortcutDescriptor/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/SiteShortcutDescriptor/"><code>SiteShortcutDescriptor</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:270](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L270)

Provider 열기 및 Provider action의 단축키 설정입니다.

***

### shortFormVideo?

> `readonly` `optional` **shortFormVideo?**: [`ShortFormVideoDescriptor`](/api/staging/3.0.0/site-api/i18n/ko/ShortFormVideo/interfaces/ShortFormVideoDescriptor/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/ShortFormVideo/interfaces/ShortFormVideoDescriptor/"><code>ShortFormVideoDescriptor</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:274](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L274)

이전·다음 영상, 자동 넘김과 게시자 차단 기능의 선언입니다.

***

### title

> `readonly` **title**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:264](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L264)

사용자에게 표시하는 제목입니다. 저장용 식별자는 별도의 id·key를 사용합니다.

***

### webExtension?

> `readonly` `optional` **webExtension?**: [`WebExtensionDescriptor`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionDescriptor/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionDescriptor/"><code>WebExtensionDescriptor</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:258](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L258)

manifest가 소유하는 브라우저 descriptor입니다. 앱 내부 페이지 주입과는 별개입니다.
