---
title: "normalizeShortFormVideoPublisher()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · ShortFormVideo"
description: "신뢰할 수 없는 게시자 데이터를 새 객체로 정리합니다. 공백을 제거한 id가 비어 있으면 undefined를 반환합니다. label이 없으면 id를 사용하고 handle의 공백도 제거합니다. imageUrl은 HTTPS 접두사가 있을 때만 유지하지만 주소를 완전히 검증하거나 이미지를 가져오지는 않습니다."
displayPath: "ShortFormVideo"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/ShortFormVideo/functions/normalizeShortFormVideoPublisher.md"
symbolKind: "Function"
---
> **normalizeShortFormVideoPublisher**(`value`): [`ShortFormVideoPublisher`](/api/staging/3.0.0/site-api/i18n/ko/ShortFormVideo/interfaces/ShortFormVideoPublisher/) \| `undefined`

정의 위치: [packages/site-api/src/ShortFormVideo.ts:120](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ShortFormVideo.ts#L120)

신뢰할 수 없는 게시자 데이터를 새 객체로 정리합니다. 공백을 제거한 id가 비어 있으면 undefined를 반환합니다. label이 없으면 id를 사용하고 handle의 공백도 제거합니다. imageUrl은 HTTPS 접두사가 있을 때만 유지하지만 주소를 완전히 검증하거나 이미지를 가져오지는 않습니다.

## Parameters

### value

`unknown`

## Returns

[`ShortFormVideoPublisher`](/api/staging/3.0.0/site-api/i18n/ko/ShortFormVideo/interfaces/ShortFormVideoPublisher/) \| `undefined`
