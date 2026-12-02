---
target: /api/staging/3.0.0/site-api/Provider/classes/AbstractUrlProvider/
locale: ko
title: afterLoad는 언제 호출되나요?
---

`afterLoad()`는 페이지에서 필요한 요소를 찾아 현재 상태에 맞게 갱신하는 훅입니다. 동영상 플레이어의 준비 완료나 SPA의 모든 경로 변경을 보장하는 이벤트가 아닙니다.

```mermaid
flowchart TD
  A["load()"] --> B["beforeLoad() 완료 대기"]
  B --> C["page가 있으면 이벤트 리스너 등록"]
  C --> D["viewer.loadURL(url)"]
  D --> E["dom-ready / did-finish-load"]
  E --> F["각 이벤트에서 afterLoad()"]
  D --> G["탐색 Promise 성공"]
  G --> H["page가 있으면 afterLoad() 추가 호출"]
```

하나의 탐색에서도 여러 번 호출될 수 있습니다. 같은 DOM 요소가 이미 있으면 재사용하고, 이벤트 리스너를 호출 횟수만큼 중복 등록하지 마세요. 비동기 이벤트 콜백과 탐색 완료 경로가 서로 기다리는 구조도 아니므로, 그림의 두 갈래에 고정된 실행 순서가 있다고 가정하면 안 됩니다.

`beforeLoad()`는 URL 탐색 전에 기다리는 준비 단계입니다. 주입 작업과 해제 가능한 등록은 이 단계에서 준비하세요. 거부되면 탐색도 시작되지 않습니다. `loadURL()`의 `ERR_ABORTED`는 마지막 훅 호출 없이 종료되며, 그전에 페이지 이벤트의 훅이 실행되었을 수 있습니다. 다른 탐색 오류는 호출자에게 전달됩니다.

이 기반 클래스는 `context.page`가 없는 경우 `afterLoad()`를 호출하지 않습니다. `script-injection` 권한과 페이지 파이프라인을 먼저 확인하세요. 자세한 활성화·반복 실행·정리 흐름은 [Provider와 페이지 생명주기](/docs/staging/3.0.0/app/i18n/ko/BundleAuthoring/Lifecycle/)에서 설명합니다.
