---
title: "SHORT_FORM_VIDEO_ACTIONS"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · ShortFormVideo"
description: "숏폼 연동에서 Provider에 전달하는 표준 action 식별자 모음입니다."
displayPath: "ShortFormVideo"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/ShortFormVideo/variables/SHORT_FORM_VIDEO_ACTIONS.md"
symbolKind: "Variable"
---
> `const` **SHORT\_FORM\_VIDEO\_ACTIONS**: `object`

정의 위치: [packages/site-api/src/ShortFormVideo.ts:10](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ShortFormVideo.ts#L10)

숏폼 연동에서 Provider에 전달하는 표준 action 식별자 모음입니다.

## Type Declaration

### announceAutoAdvance

> `readonly` **announceAutoAdvance**: `"kawaikara:short-form-video:announce-auto-advance"` = `'kawaikara:short-form-video:announce-auto-advance'`

자동 넘김 설정 변경을 Provider에 알리는 표준 action 식별자입니다.

### announcePublisherBan

> `readonly` **announcePublisherBan**: `"kawaikara:short-form-video:announce-publisher-ban"` = `'kawaikara:short-form-video:announce-publisher-ban'`

게시자 차단 목록 변경을 Provider에 알리는 표준 action 식별자입니다.

### next

> `readonly` **next**: `"kawaikara:short-form-video:next"` = `'kawaikara:short-form-video:next'`

다음 숏폼 영상으로 이동하는 표준 action 식별자입니다.

### previous

> `readonly` **previous**: `"kawaikara:short-form-video:previous"` = `'kawaikara:short-form-video:previous'`

이전 숏폼 영상으로 이동하는 표준 action 식별자입니다.
