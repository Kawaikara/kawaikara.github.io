---
title: "VideoEffectsAPI"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · VideoEffects"
description: "앱은 기술적 지원 여부, 원래 재생으로의 복귀와 생명주기를 담당합니다. 콘텐츠 종류는 Provider·Plugin이 결정합니다."
displayPath: "VideoEffects"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/VideoEffects/interfaces/VideoEffectsAPI.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/VideoEffects.ts:32](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/VideoEffects.ts#L32)

앱은 기술적 지원 여부, 원래 재생으로의 복귀와 생명주기를 담당합니다. 콘텐츠 종류는 Provider·Plugin이 결정합니다.

## Methods

### register()

> **register**(`descriptor`): [`Disposable`](/api/staging/3.0.0/site-api/i18n/ko/Disposable/interfaces/Disposable/)

정의 위치: [packages/site-api/src/VideoEffects.ts:34](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/VideoEffects.ts#L34)

Disposable로 효과 등록을 취소할 수 있습니다. 지원하지 않거나 실행에 실패하면 원본 재생을 유지하고 진단 로그를 기록합니다.

#### Parameters

##### descriptor

[`VideoEffectDescriptor`](/api/staging/3.0.0/site-api/i18n/ko/VideoEffects/interfaces/VideoEffectDescriptor/)

#### Returns

[`Disposable`](/api/staging/3.0.0/site-api/i18n/ko/Disposable/interfaces/Disposable/)
