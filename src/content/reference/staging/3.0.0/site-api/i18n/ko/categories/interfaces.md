---
title: "Interfaces"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · categories"
description: "Modules and symbols in the Interfaces area of Site API. Open an item to inspect its declaration path, contract, properties, and signatures."
displayPath: "categories/interfaces"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "categories/interfaces.md"
symbolKind: "Reference"
---
## Interfaces

- [BundleBrowserProfileDescriptor](/api/staging/3.0.0/site-api/i18n/ko/Plugin/interfaces/BundleBrowserProfileDescriptor/) — 하나의 Bundle이 선언하는 지속형 브라우저 프로필입니다.
- [BundleDefinition](/api/staging/3.0.0/site-api/i18n/ko/Plugin/interfaces/BundleDefinition/) — 설치 가능한 확장의 단위입니다. Provider, 루트 Plugin 또는 둘 다 포함할 수 있으며 하나 이상은 필요합니다. 루트 Plugin은 providerIds로 다른 Bundle의 Provider를 지정하거나 대상 목록을 생략해 모든 Provider에 적용합니다.
- [BundleLocaleDescriptor](/api/staging/3.0.0/site-api/i18n/ko/Plugin/interfaces/BundleLocaleDescriptor/) — Bundle에서 지원하는 언어와 기본 언어를 선언합니다.
- [BundleManifest](/api/staging/3.0.0/site-api/i18n/ko/Plugin/interfaces/BundleManifest/) — 설치 가능한 Bundle 루트의 manifest 정보입니다.
- [BundleUpdateContext](/api/staging/3.0.0/site-api/i18n/ko/Plugin/interfaces/BundleUpdateContext/) — 사용자가 업데이트를 누를 때 신뢰된 Bundle resolver에 전달하는 실행 환경입니다.
- [CapabilityRegistry](/api/staging/3.0.0/site-api/i18n/ko/PluginAPI/interfaces/CapabilityRegistry/) — 구체적인 Provider·Plugin 클래스 참조 대신 계약을 통해 서비스를 공유합니다.
- [CapabilityToken\](/api/staging/3.0.0/site-api/i18n/ko/PluginAPI/interfaces/CapabilityToken/) — 활성 Provider 하나 안에서 공유하는 버전과 타입이 있는 서비스 계약입니다.
- [Disposable](/api/staging/3.0.0/site-api/i18n/ko/Disposable/interfaces/Disposable/) — 리스너·타이머 등 등록이 소유한 자원을 dispose()로 해제하는 계약입니다. 구현은 반복 해제에도 안전해야 합니다.
- [ExternalAppAction](/api/staging/3.0.0/site-api/i18n/ko/ExternalApps/interfaces/ExternalAppAction/) — adapter 소유 함수 계약입니다. 앱은 미디어·다운로드 의미를 내장 가정하지 않습니다.
- [ExternalAppCallback](/api/staging/3.0.0/site-api/i18n/ko/ExternalApps/interfaces/ExternalAppCallback/) — 한 번의 호출에만 유효한 callback 접근 정보입니다. 영구 저장하거나 Renderer에 노출하지 마세요.
- [ExternalAppDescriptor](/api/staging/3.0.0/site-api/i18n/ko/ExternalApps/interfaces/ExternalAppDescriptor/) — 외부 앱의 신뢰된 transport adapter가 제공하는 등록 선언입니다.
- [ExternalAppInfo](/api/staging/3.0.0/site-api/i18n/ko/ExternalApps/interfaces/ExternalAppInfo/) — 설치·등록 상태의 공개 스냅샷입니다. 네이티브 경로나 비밀정보는 포함하지 않습니다.
- [ExternalAppIntegration](/api/staging/3.0.0/site-api/i18n/ko/ExternalApps/interfaces/ExternalAppIntegration/) — Provider가 소유하는 외부 앱 프로토콜 adapter입니다. 호스트는 탐색·네이티브 실행·callback·자원 권한을 제공합니다. 로드한 Bundle에 포함된 코드만 구현하며 manifest가 실행 코드를 제공하지 않습니다.
- [ExternalAppLaunchContext](/api/staging/3.0.0/site-api/i18n/ko/ExternalApps/interfaces/ExternalAppLaunchContext/) — 외부 앱 전달을 준비할 때 권한 검사를 거쳐 제공하는 자원입니다.
- [ExternalAppPermission](/api/staging/3.0.0/site-api/i18n/ko/ExternalApps/interfaces/ExternalAppPermission/) — 각각 독립적으로 동의할 수 있는 adapter의 자원 접근 선언입니다.
- [ExternalAppRequest](/api/staging/3.0.0/site-api/i18n/ko/ExternalApps/interfaces/ExternalAppRequest/) — adapter가 해석하는 호출입니다. manager는 앱별 parameters의 의미를 해석하지 않습니다.
- [ExternalApps](/api/staging/3.0.0/site-api/i18n/ko/ExternalApps/interfaces/ExternalApps/) — Provider용 제한된 외부 앱 서비스입니다. 등록·설치·실행 파일 접근 권한은 없습니다.
- [ExternalLoginOptions](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/ExternalLoginOptions/) — 임시 브라우저 시작 주소, 완료 판별, 쿠키 동기화와 Viewer 복구 정책을 설정합니다.
- [GitHubReleaseBundleUpdateOptions](/api/staging/3.0.0/site-api/i18n/ko/BundleUpdates/interfaces/GitHubReleaseBundleUpdateOptions/) — 채널별 GitHub 저장소와 찾을 배포 자산 이름을 지정합니다.
- [PictureInPictureDomSubtitleOptions](/api/staging/3.0.0/site-api/i18n/ko/PictureInPictureSubtitles/interfaces/PictureInPictureDomSubtitleOptions/) — DOM 자막을 위한 선택적 편의 adapter입니다. 자체 controller를 구현하면 사용할 필요가 없습니다.
- [PictureInPictureSubtitleAlignment](/api/staging/3.0.0/site-api/i18n/ko/PictureInPictureSubtitles/interfaces/PictureInPictureSubtitleAlignment/) — Provider가 지정하는 자막 배치입니다. 생략한 축은 앱 기본 정렬을 유지합니다.
- [PictureInPictureSubtitleController](/api/staging/3.0.0/site-api/i18n/ko/PictureInPictureSubtitles/interfaces/PictureInPictureSubtitleController/) — 활성 PiP 플레이어 frame마다 생성하는 Provider 소유 자막 adapter입니다.
- [PluginActionsAPI](/api/staging/3.0.0/site-api/i18n/ko/PluginAPI/interfaces/PluginActionsAPI/) — 이름 공간이 있는 명시적 action id를 사용합니다. 중복 소유자는 거부됩니다.
- [PluginAppAPI](/api/staging/3.0.0/site-api/i18n/ko/PluginAPI/interfaces/PluginAppAPI/) — 제한된 앱 서비스입니다. Electron BrowserWindow나 앱 내부 객체를 임의로 연결하는 대상이 아닙니다.
- [PluginContext](/api/staging/3.0.0/site-api/i18n/ko/Plugin/interfaces/PluginContext/) — 활성 Plugin에 공급하는 페이지·설정·action·서비스·정리 범위입니다.
- [PluginDefinition](/api/staging/3.0.0/site-api/i18n/ko/Plugin/interfaces/PluginDefinition/) — Plugin manifest와 실행 생성자를 묶어 코드에서 Bundle을 구성할 때 사용합니다.
- [PluginLifetime](/api/staging/3.0.0/site-api/i18n/ko/PluginAPI/interfaces/PluginLifetime/) — 앱은 Plugin의 비동기 정리보다 먼저 권한을 회수합니다.
- [PluginManifest](/api/staging/3.0.0/site-api/i18n/ko/Plugin/interfaces/PluginManifest/) — 하나의 Plugin 디렉터리가 소유하는 파일시스템 manifest입니다.
- [PluginMetadata](/api/staging/3.0.0/site-api/i18n/ko/Plugin/interfaces/PluginMetadata/) — Plugin의 식별자, 활성화 설정, 기능 설정, 적용 Provider와 패널을 선언합니다.
- [PluginNetworkAPI](/api/staging/3.0.0/site-api/i18n/ko/PluginAPI/interfaces/PluginNetworkAPI/) — 앱이 관리하는 요청 hook입니다. priority가 높은 순서로 실행하며 취소가 항상 우선합니다.
- [PluginRuntimeState](/api/staging/3.0.0/site-api/i18n/ko/PluginAPI/interfaces/PluginRuntimeState/) — 실제 실행 상태는 저장된 활성화 희망 상태와 별개입니다.
- [PluginSettingsAPI](/api/staging/3.0.0/site-api/i18n/ko/PluginAPI/interfaces/PluginSettingsAPI/) — 이 Plugin이 선언한 저장 설정과 유효한 기본값을 제공합니다.
- [PluginViewPanelDescriptor](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/PluginViewPanelDescriptor/) — 패널 식별자, 표시 제목, 정렬 순서와 렌더링할 내용을 선언합니다.
- [ProviderBooleanSettingDescriptor](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/ProviderBooleanSettingDescriptor/) — 앱이 표시하고 저장하는 boolean 스위치의 기본값과 변경 시 재로딩 정책입니다.
- [ProviderDefinition](/api/staging/3.0.0/site-api/i18n/ko/Plugin/interfaces/ProviderDefinition/) — Provider 디렉터리 하나와 manifest 진입점에서 읽은 코드를 묶은 정의입니다.
- [ProviderDownloadContext](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/ProviderDownloadContext/) — Viewer 활성화 없이 정적 다운로드 handler에 제공하는 서비스입니다.
- [ProviderDownloadResult](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/ProviderDownloadResult/) — Provider가 선택한 앱과 데스크톱 설정 UI에서 사용할 전달 결과입니다.
- [ProviderFileDropDescriptor](/api/staging/3.0.0/site-api/i18n/ko/DragDrop/interfaces/ProviderFileDropDescriptor/) — 선언형 파일 드롭 연결입니다. 대상 판별만으로 Provider를 생성하거나 페이지를 이동하면 안 됩니다.
- [ProviderItemListSettingDescriptor](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/ProviderItemListSettingDescriptor/) — 게시자 차단 목록처럼 항목 배열을 표시하는 설정입니다. 비어 있을 때의 안내 문구를 지정할 수 있습니다.
- [ProviderLocale\](/api/staging/3.0.0/site-api/i18n/ko/Locale/interfaces/ProviderLocale/) — 타입이 있는 번역 key로 언어별 표시 문구 또는 런타임 문구 하나를 조회하는 서비스입니다.
- [ProviderManifest](/api/staging/3.0.0/site-api/i18n/ko/Plugin/interfaces/ProviderManifest/) — 하나의 Provider 디렉터리가 소유하는 파일시스템 manifest입니다.
- [ProviderManifestPictureInPictureDescriptor](/api/staging/3.0.0/site-api/i18n/ko/Plugin/interfaces/ProviderManifestPictureInPictureDescriptor/) — manifest가 소유하는 PiP 활성화 스위치입니다. 사이트별 동작은 @provider()에서 정의합니다.
- [ProviderMetadata](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/ProviderMetadata/) — 앱이 사용하는 Provider 식별·표시·기능·권한의 통합 메타데이터입니다.
- [ProviderPictureInPictureSession](/api/staging/3.0.0/site-api/i18n/ko/PictureInPictureSubtitles/interfaces/ProviderPictureInPictureSession/) — 앱이 소유하며 플레이어 frame에 한정된 기능입니다. Electron 객체나 원격 DOM 핸들을 노출하지 않습니다.
- [ProviderSelectSettingDescriptor](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/ProviderSelectSettingDescriptor/) — 앱에서 단일 선택 설정 UI를 만들기 위한 key·기본값·선택지 선언입니다.
- [ProviderSettingCategoryDescriptor](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/ProviderSettingCategoryDescriptor/) — 관련 설정을 하나의 제목과 설명 아래 묶는 카테고리입니다.
- [ProviderSettingDescriptorBase](/api/staging/3.0.0/site-api/i18n/ko/Provider/InternalDeclarations/interfaces/ProviderSettingDescriptorBase/) — 모든 설정 제어가 공유하는 저장 key와 사용자용 제목·설명입니다.
- [ProviderSettingListItem](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/ProviderSettingListItem/) — 목록 설정에 저장하는 항목의 안정적 id와 표시 라벨·설명·이미지입니다.
- [ProviderSettingsDescriptor](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/ProviderSettingsDescriptor/) — 환경설정에 표시할 카테고리별 Provider 설정 선언입니다.
- [ShortFormVideoDescriptor](/api/staging/3.0.0/site-api/i18n/ko/ShortFormVideo/interfaces/ShortFormVideoDescriptor/) — Kawaikara가 이해하는 표준 숏폼 기능입니다. Provider가 기능을 선언하면 앱이 일반 창·PiP 단축키와 설정 저장을 제공합니다.
- [ShortFormVideoPublisher](/api/staging/3.0.0/site-api/i18n/ko/ShortFormVideo/interfaces/ShortFormVideoPublisher/) — 현재 숏폼 영상 게시자의 식별자와 표시 정보입니다.
- [SiteActions](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteActions/) — 페이지에서 앱의 action 처리로 연결할 URL을 생성하는 서비스입니다.
- [SiteActionShortcutDescriptor](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/SiteActionShortcutDescriptor/) — 키 조합을 활성 Provider의 action으로 연결하는 단축키 선언입니다.
- [SiteAddressDescriptor](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/SiteAddressDescriptor/) — 공용 주소 표시줄에서 이 Provider로 연결할 호스트 범위를 선언합니다.
- [SiteBrowser](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteBrowser/) — Viewer와 popup의 브라우저 식별 정보를 일시적으로 적용하는 서비스입니다.
- [SiteBrowserIdentityOptions](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteBrowserIdentityOptions/) — User-Agent, Client Hints와 HTTPS 헤더 적용 범위를 지정합니다.
- [SiteContext](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteContext/) — 활성 Provider 하나에 공급하는 호스트 기능입니다. 선택 기능은 선언 권한과 호스트 지원 여부를 확인해야 합니다.
- [SiteCookieClearOptions](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteCookieClearOptions/) — 삭제 대상 쿠키의 호스트 범위와 선택적 이름 목록입니다.
- [SiteCookieMetadata](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteCookieMetadata/) — 값을 노출하지 않고 쿠키 존재 여부를 확인하기 위한 이름·도메인 쌍입니다.
- [SiteCookieQuery](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteCookieQuery/) — 조회 대상 HTTPS 호스트 범위입니다. 상위 호스트는 하위 도메인도 포함합니다.
- [SiteCookieStore](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteCookieStore/) — Provider가 선언한 권한 범위에서 쿠키 메타데이터를 조회하거나 쿠키를 지우는 서비스입니다.
- [SiteExternalBrowser](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteExternalBrowser/) — 임시 외부 브라우저 로그인과 종료를 요청하는 호스트 서비스입니다.
- [SiteExternalLoginFlow](/api/staging/3.0.0/site-api/i18n/ko/ExternalLoginFlow/interfaces/SiteExternalLoginFlow/) — 로그인 action 처리와 페이지 버튼 연결 갱신·해제를 묶은 flow입니다.
- [SiteExternalLoginFlowOptions](/api/staging/3.0.0/site-api/i18n/ko/ExternalLoginFlow/interfaces/SiteExternalLoginFlowOptions/) — 로그인 버튼 선택자, action id, 외부 로그인 options를 선언합니다.
- [SiteIsolationDescriptor](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/SiteIsolationDescriptor/) — 사이트 Session의 격리·프로필 공유와 DRM 여부를 지정합니다.
- [SiteLocaleContext](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteLocaleContext/) — 앱·Bundle·사이트에 대해 호스트가 결정한 언어 정보입니다.
- [SiteLocaleDescriptor](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/SiteLocaleDescriptor/) — 번역 JSON 경로, 지원 언어와 기본 언어를 지정합니다.
- [SiteLogger](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteLogger/) — 현재 연동의 범위가 부착된 로그 서비스입니다. 로그와 실제 작업 성공·실패 결과는 별개입니다.
- [SiteLoginControlInjectionOptions](/api/staging/3.0.0/site-api/i18n/ko/SiteUtilities/interfaces/SiteLoginControlInjectionOptions/) — 페이지 로그인 컨트롤을 앱 action에 연결할 marker·선택자·대체 라벨 정보입니다.
- [SiteMenuDescriptor](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/SiteMenuDescriptor/) — 앱 메뉴에서 Provider를 표시할 카테고리·순서·아이콘·패널 선언입니다.
- [SitePageInjection](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SitePageInjection/) — 생명주기 이벤트에 따라 반복 실행할 페이지 소스와 정리 스크립트의 등록 계약입니다.
- [SitePagePipeline](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SitePagePipeline/) — 앱 소유 페이지 실행 pipeline입니다. 문서 생명주기별 실행, frame 순회, 실패 격리, 진단과 정리를 한곳에서 처리합니다.
- [SitePictureInPictureDescriptor](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/SitePictureInPictureDescriptor/) — 앱 PiP 제공 여부와 페이지 자체 PiP 억제, 선택자 등 사이트별 정책입니다.
- [SiteRequestDetails](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/SiteRequestDetails/) — 요청 hook에 전달하는 URL·HTTP 메서드·헤더 스냅샷입니다.
- [SiteRequestRedirect](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/SiteRequestRedirect/) — 요청 hook이 반환하는 취소 또는 redirect 지시입니다. 반환하지 않으면 원래 요청을 유지합니다.
- [SiteShortcutDescriptor](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/SiteShortcutDescriptor/) — Provider 열기 단축키와 Provider 내부 action 단축키 목록입니다.
- [SiteViewer](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteViewer/) — Provider의 외부 페이지 또는 등록된 내부 view를 여는 호스트 서비스입니다.
- [VideoEffectDescriptor](/api/staging/3.0.0/site-api/i18n/ko/VideoEffects/interfaces/VideoEffectDescriptor/) — 원본 영상과 같은 실행 환경에서 사용하는 신뢰된 Bundle의 효과 정의입니다. frame IPC를 통해 실행 객체를 넘기지 않습니다.
- [VideoEffectsAPI](/api/staging/3.0.0/site-api/i18n/ko/VideoEffects/interfaces/VideoEffectsAPI/) — 앱은 기술적 지원 여부, 원래 재생으로의 복귀와 생명주기를 담당합니다. 콘텐츠 종류는 Provider·Plugin이 결정합니다.
- [WebExtensionActionDefinition](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionActionDefinition/) — 데스크톱에서 구현한 action의 표시 문구와 실행 경로를 정의합니다.
- [WebExtensionContextItem](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionContextItem/) — 표시 순서대로 나열하는 브라우저 기본 우클릭 메뉴 항목입니다.
- [WebExtensionDescriptor](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionDescriptor/) — 앱이 공개하는 브라우저 연동 계약입니다. 확장 프로그램 안에 사이트 카탈로그나 사이트별 동작을 하드코딩하지 않습니다.
- [WebExtensionInvocation](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionInvocation/) — 외부 Provider handler에 전달하는 데스크톱 전용 요청입니다.
- [WebExtensionItem](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionItem/) — Provider가 소유하는 메뉴 항목의 표시·실행 정보입니다.
- [WebExtensionLabel](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionLabel/) — 브라우저에 표시할 일반 텍스트입니다. manifest에서는 %locale.message.key% 형식의 번역 참조를 사용할 수 있습니다.
- [WebExtensionMenu](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionMenu/) — 공용 브라우저 adapter가 해석하는 DOM 삽입 규칙입니다. 실행할 JavaScript를 전달하는 계약이 아닙니다.
- [WebExtensionProvider](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionProvider/) — Viewer를 활성화하지 않고도 읽을 수 있도록 직렬화한 Provider 정보입니다.
- [WebExtensionResult](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionResult/) — 데스크톱 action이 브라우저에 요청할 수 있는 제한된 결과 형식입니다.
- [WebExtensionSetting](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionSetting/) — Provider가 선언하고 브라우저 adapter가 표시하는 boolean 설정입니다.
