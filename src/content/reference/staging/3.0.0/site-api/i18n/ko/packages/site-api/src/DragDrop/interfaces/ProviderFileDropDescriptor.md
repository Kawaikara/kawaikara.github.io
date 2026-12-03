---
title: "ProviderFileDropDescriptor"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · DragDrop"
description: "선언형 파일 드롭 연결입니다. 대상 판별만으로 Provider를 생성하거나 페이지를 이동하면 안 됩니다."
displayPath: "DragDrop"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/DragDrop/interfaces/ProviderFileDropDescriptor.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/DragDrop.ts:5](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/DragDrop.ts#L5)

선언형 파일 드롭 연결입니다. 대상 판별만으로 Provider를 생성하거나 페이지를 이동하면 안 됩니다.

## Properties

### action

> `readonly` **action**: `"open-local-video"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;open-local-video&quot;</code></span>

정의 위치: [packages/site-api/src/DragDrop.ts:11](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/DragDrop.ts#L11)

앱의 Video 기능으로 전달합니다. 추가 payload나 action은 아직 구현되지 않았습니다.

### extensions

> `readonly` **extensions**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

정의 위치: [packages/site-api/src/DragDrop.ts:9](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/DragDrop.ts#L9)

점을 포함한 소문자 확장자 목록입니다. MIME 정보만 신뢰하지 않습니다.

***

### scope

> `readonly` **scope**: [`FileDropScope`](/api/staging/3.0.0/site-api/i18n/ko/DragDrop/type-aliases/FileDropScope/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/DragDrop/type-aliases/FileDropScope/"><code>FileDropScope</code></a></span>

정의 위치: [packages/site-api/src/DragDrop.ts:7](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/DragDrop.ts#L7)

global은 어떤 Provider 위에서도, local은 이 Provider 위에서만 작동합니다.
