---
title: "Type Aliases"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · categories"
description: "Modules and symbols in the Type Aliases area of Site API. Open an item to inspect its declaration path, contract, properties, and signatures."
displayPath: "categories/type-aliases"
section: "site-api"
sourceRef: "549a353"
sourcePath: "categories/type-aliases.md"
symbolKind: "Reference"
---
## Type Aliases

- [BundleReleaseChannel](/api/staging/3.0.0/site-api/i18n/ko/Plugin/type-aliases/BundleReleaseChannel/) — 배포 채널 stable·staging·nightly 중 하나입니다. 업데이트 resolver가 채널별 배포를 고를 때 사용합니다.
- [BundleUpdateDefinition](/api/staging/3.0.0/site-api/i18n/ko/Plugin/type-aliases/BundleUpdateDefinition/) — 검증을 마친 뒤 런타임에서 사용하는 Bundle 업데이트 정의입니다.
- [BundleUpdateManifest](/api/staging/3.0.0/site-api/i18n/ko/Plugin/type-aliases/BundleUpdateManifest/) — 최상위 Bundle manifest에 저장하는 업데이트 선언입니다.
- [BundleUpdateResolver](/api/staging/3.0.0/site-api/i18n/ko/Plugin/type-aliases/BundleUpdateResolver/) — 현재 버전과 실행 환경을 받아 업데이트 압축 파일 URL을 반환하는 함수 계약입니다.
- [ExternalAppPermissionKind](/api/staging/3.0.0/site-api/i18n/ko/ExternalApps/type-aliases/ExternalAppPermissionKind/) — 외부 adapter가 요청할 수 있는 Kawaikara 소유 자원 종류입니다.
- [ExternalAppResult](/api/staging/3.0.0/site-api/i18n/ko/ExternalApps/type-aliases/ExternalAppResult/) — accepted는 앱에 전달했다는 의미이며 백그라운드 작업 완료를 뜻하지 않습니다.
- [ExternalLoginResult](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/type-aliases/ExternalLoginResult/) — 외부 로그인의 종료 결과입니다. completed와 cancelled를 구분하며 취소는 인증 성공을 뜻하지 않습니다.
- [FileDropScope](/api/staging/3.0.0/site-api/i18n/ko/DragDrop/type-aliases/FileDropScope/) — 등록된 Provider가 OS 파일 드롭을 받을 범위입니다.
- [NewWindowPolicy](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/type-aliases/NewWindowPolicy/) — 새 창 요청을 외부 브라우저·Viewer·popup으로 보내거나 거부하거나 기본 처리에 맡기는 정책입니다.
- [PluginConstructor](/api/staging/3.0.0/site-api/i18n/ko/Plugin/type-aliases/PluginConstructor/) — Plugin loader가 활성화마다 사용하는 생성자 계약입니다. 해당 활성화에 한정된 PluginContext를 받습니다.
- [PluginPageAPI](/api/staging/3.0.0/site-api/i18n/ko/PluginAPI/type-aliases/PluginPageAPI/) — Plugin은 소유 Provider의 page pipeline 전체를 dispose할 수 없습니다.
- [PluginViewPanelContent](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/PluginViewPanelContent/) — PluginView에 표시할 내부 view 또는 sandbox HTML 문서의 구분 가능한 합집합입니다.
- [ProviderConstructor()](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderConstructor/) — Provider loader가 받는 생성자와, Viewer를 열지 않고 사용할 수 있는 선택적 정적 연동 계약입니다. 생성 시 앱 소유 SiteContext를 받습니다.
- [ProviderDecoratorMetadata](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderDecoratorMetadata/) — 코드가 소유하는 Provider descriptor입니다. 설치·탐색 메타데이터는 manifest에, 설정과 사이트별 실행 정책은 여기에 둡니다. 번역 문구는 Provider locale 리소스에서 가져옵니다.
- [ProviderLocaleResource](/api/staging/3.0.0/site-api/i18n/ko/Locale/type-aliases/ProviderLocaleResource/) — 언어별로 메시지 key와 문자열을 저장하는 읽기 전용 번역 사전입니다.
- [ProviderLocalizedText](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderLocalizedText/) — 단일 표시 문자열 또는 locale별 문자열 사전입니다.
- [ProviderManifestDescriptors](/api/staging/3.0.0/site-api/i18n/ko/Plugin/type-aliases/ProviderManifestDescriptors/) — 설치·탐색 단계에서 읽는 Provider의 정적 descriptor 묶음입니다.
- [ProviderSettingDescriptor](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderSettingDescriptor/) — Provider와 Plugin 설정에서 사용하는 제어 타입의 공용 합집합입니다. 각 선언 위치가 허용하는 부분집합도 확인하세요.
- [ProviderSettings](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderSettings/) — 설정 key를 저장값에 연결하는 읽기 전용 스냅샷입니다. 누락된 key는 기본값으로 처리합니다.
- [ProviderSettingValue](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderSettingValue/) — 저장 가능한 설정값의 합집합입니다. 사용하기 전에 해당 설정 선언의 타입으로 좁혀야 합니다.
- [ShortFormVideoAction](/api/staging/3.0.0/site-api/i18n/ko/ShortFormVideo/type-aliases/ShortFormVideoAction/) — 표준 숏폼 action 상수에서 추론한 식별자 합집합입니다.
- [ShortFormVideoCommand](/api/staging/3.0.0/site-api/i18n/ko/ShortFormVideo/type-aliases/ShortFormVideoCommand/) — Provider가 처리할 이전·다음·설정 알림·차단 알림 명령입니다.
- [SitePageFrameScope](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/type-aliases/SitePageFrameScope/) — 주 문서만 실행할지 현재 frame 하위 트리 전체에 실행할지 정하는 범위입니다.
- [SitePagePhase](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/type-aliases/SitePagePhase/) — 주 문서 DOM 준비, 주 문서 로딩 완료, frame 로딩 완료 신호입니다. SPA 경로 변경 이벤트와는 다릅니다.
- [SitePermission](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/SitePermission/) — Bundle·Provider가 선언할 수 있는 호스트 기능 권한 이름의 합집합입니다.
- [SiteRequestHeaders](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/SiteRequestHeaders/) — HTTP 헤더 이름을 문자열 값에 연결하는 읽기 전용 객체입니다.
- [WebExtensionAction](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/type-aliases/WebExtensionAction/) — Provider 내부의 action 식별자입니다. 실행할 handler는 Kawaikara에 남습니다.
