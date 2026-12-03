---
title: "Classes"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · categories"
description: "Modules and symbols in the Classes area of Site API. Open an item to inspect its declaration path, contract, properties, and signatures."
displayPath: "categories/classes"
section: "site-api"
sourceRef: "549a353"
sourcePath: "categories/classes.md"
symbolKind: "Reference"
---
## Classes

- [AbstractPlugin](/api/staging/3.0.0/site-api/i18n/ko/Plugin/classes/AbstractPlugin/) — 활성 Provider에 선택 기능을 추가하는 기본 클래스입니다. 앱이 범위가 제한된 context로 생성하고 activate()를 호출합니다. 비활성화나 Provider 종료 시 먼저 권한을 회수한 뒤 정리합니다.
- [AbstractProvider](/api/staging/3.0.0/site-api/i18n/ko/Provider/classes/AbstractProvider/) — 활성 사이트 연동 하나를 소유합니다. 앱이 context를 공급하고 초기 설정을 적용한 뒤 load()를, 인스턴스 종료 시 unload()를 호출합니다. Electron 창 직접 조작 대신 정책 메서드를 재정의하세요.
- [AbstractUrlProvider](/api/staging/3.0.0/site-api/i18n/ko/Provider/classes/AbstractUrlProvider/) — URL 기반 Provider의 기본 로딩 흐름입니다. 앱 소유 페이지 이벤트를 연결하고 탐색 전·후 확장 hook을 제공합니다.
- [DisposableStore](/api/staging/3.0.0/site-api/i18n/ko/Disposable/classes/DisposableStore/) — Disposable 집합을 관리합니다. clear()는 현재 항목을 해제하고 재사용을 허용합니다. dispose()는 저장소를 영구 종료하며 이후 추가된 항목도 즉시 해제합니다.
