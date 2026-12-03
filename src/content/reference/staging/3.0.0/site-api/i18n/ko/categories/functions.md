---
title: "Functions"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · categories"
description: "Modules and symbols in the Functions area of Site API. Open an item to inspect its declaration path, contract, properties, and signatures."
displayPath: "categories/functions"
section: "site-api"
sourceRef: "549a353"
sourcePath: "categories/functions.md"
symbolKind: "Reference"
---
## Functions

- [createChromiumClientHints()](/api/staging/3.0.0/site-api/i18n/ko/SiteUtilities/functions/createChromiumClientHints/) — 전달한 User-Agent의 Chrome 주 버전으로 기본 Sec-CH-UA 값을 만듭니다. Chrome·Chromium 버전을 찾지 못하거나 안전한 정수로 해석할 수 없으면 undefined를 반환합니다.
- [createChromiumUserAgent()](/api/staging/3.0.0/site-api/i18n/ko/SiteUtilities/functions/createChromiumUserAgent/) — User-Agent에서 공백으로 시작하는 Electron/버전 및 kawaikara/버전 토큰을 제거하고 양끝 공백을 정리합니다. 나머지 토큰은 유지합니다. Chrome 버전을 새로 만들거나 요청 헤더를 직접 적용하지 않습니다.
- [createExternalLoginFlow()](/api/staging/3.0.0/site-api/i18n/ko/ExternalLoginFlow/functions/createExternalLoginFlow/) — 로그인 버튼 연결을 page pipeline에 등록하고 중복 로그인 방지·완료 후 재주입·진단을 관리합니다. script-injection이 없으면 오류입니다. 반환한 flow를 subscriptions에 등록해 페이지 hook을 정리하세요. dispose는 등록을 해제하며 이미 시작한 로그인 Promise를 강제로 중단하지 않습니다.
- [createGitHubReleaseBundleUpdateResolver()](/api/staging/3.0.0/site-api/i18n/ko/BundleUpdates/functions/createGitHubReleaseBundleUpdateResolver/) — 인증정보 없이 GitHub Releases를 조회하는 Bundle 업데이트 resolver를 만듭니다. 채널별 저장소의 최근 20개 중 첫 비초안 릴리스를 선택하며 stable에서는 prerelease도 제외합니다. 지정 자산이 없거나 HTTP 요청이 실패하면 예외입니다. 반환값은 다운로드 URL이며 설치까지 수행하지 않습니다.
- [createLoginControlInjection()](/api/staging/3.0.0/site-api/i18n/ko/SiteUtilities/functions/createLoginControlInjection/) — 페이지의 로그인 버튼을 외부 로그인 action에 연결할 스크립트를 만듭니다. createExternalLoginFlow가 활성 Provider의 SitePagePipeline에 등록합니다. Netflix·CoupangPlay Provider도 이 flow를 만들며 내부 installLoginControl을 직접 실행하지 않습니다.
- [defineBundle()](/api/staging/3.0.0/site-api/i18n/ko/Plugin/functions/defineBundle/) — kind를 bundle로 설정하고 생략한 plugins를 빈 배열로 채운 Bundle 정의를 만듭니다. Provider와 Plugin이 모두 없으면 오류입니다. 소유 컬렉션을 복사·동결하지만 설치 시 manifest와 권한에 대한 전체 검증은 별도로 수행됩니다.
- [defineCapability()](/api/staging/3.0.0/site-api/i18n/ko/PluginAPI/functions/defineCapability/) — 메서드로만 구성된 서비스 계약 token을 만듭니다. 빈 id나 1 이상 정수가 아닌 version은 오류이며 결과는 동결됩니다. 실제 구현은 등록하지 않으므로 capabilities.provide를 별도로 호출해야 합니다.
- [definePlugin()](/api/staging/3.0.0/site-api/i18n/ko/Plugin/functions/definePlugin/) — 코드로 Bundle을 구성할 때 사용할 동결된 Plugin 정의를 만듭니다. manifest와 providerIds 배열을 복사합니다. Plugin을 생성·활성화하거나 manifest 전체를 검증하지는 않습니다.
- [defineProvider()](/api/staging/3.0.0/site-api/i18n/ko/Plugin/functions/defineProvider/) — Provider 생성자, manifest, 번역 문구, 자식 Plugin을 동결된 정의로 묶습니다. 소유 배열과 번역 사전을 복사합니다. Viewer를 열거나 설치 파일을 검증하지 않습니다.
- [defineProviderLocale()](/api/staging/3.0.0/site-api/i18n/ko/Locale/functions/defineProviderLocale/) — locale.json에서 읽은 사전을 타입이 있는 text/resolve 서비스로 감쌉니다. 언어가 하나도 없으면 오류입니다. key의 유효성은 타입으로 제한하며 실제 문구 누락은 조회할 때 검사합니다.
- [getPluginMetadata()](/api/staging/3.0.0/site-api/i18n/ko/Decorators/functions/getPluginMetadata/) — @plugin이 생성자에 저장한 메타데이터를 읽고 표시가 없으면 undefined를 반환합니다. manifest 검증이나 Plugin 활성화는 수행하지 않습니다.
- [getProviderMetadata()](/api/staging/3.0.0/site-api/i18n/ko/Decorators/functions/getProviderMetadata/) — @provider가 생성자에 저장한 메타데이터를 읽습니다. 표시가 없으면 undefined를 반환합니다. 반환값은 저장된 객체이며 수정용 복사본이나 manifest와 병합한 정의가 아닙니다.
- [hasHttpScheme()](/api/staging/3.0.0/site-api/i18n/ko/TextValidation/functions/hasHttpScheme/) — HTTP 또는 HTTPS 접두사가 있는지 검사합니다. 호스트의 신뢰성이나 전체 URL 유효성은 검증하지 않습니다.
- [hasSupportedProviderIconSource()](/api/staging/3.0.0/site-api/i18n/ko/TextValidation/functions/hasSupportedProviderIconSource/) — 허용된 HTTPS 또는 이미지 data 접두사가 있는지 검사합니다. 이미지 디코딩이나 URL 전체 검증은 수행하지 않습니다.
- [isBlankPopupUrl()](/api/staging/3.0.0/site-api/i18n/ko/TextValidation/functions/isBlankPopupUrl/) — about:blank 또는 query·fragment가 붙은 about:blank인지 대소문자를 무시하고 검사합니다.
- [isBrowserClassList()](/api/staging/3.0.0/site-api/i18n/ko/TextValidation/functions/isBrowserClassList/) — 클래스 목록이 영문·숫자·밑줄·공백·하이픈으로만 구성되었는지 검사합니다. 빈 문자열도 허용합니다.
- [isBrowserLocaleKey()](/api/staging/3.0.0/site-api/i18n/ko/TextValidation/functions/isBrowserLocaleKey/) — 브라우저 라벨의 locale key 형식을 검사합니다. adapter가 허용하는 형식 검사이며 BCP 47 전체 유효성 검사가 아닙니다.
- [isBrowserProviderHost()](/api/staging/3.0.0/site-api/i18n/ko/TextValidation/functions/isBrowserProviderHost/) — 브라우저 카탈로그의 호스트가 소문자 다중 도메인 형식인지 검사합니다. 마지막 라벨은 영문 263자입니다. DNS 존재 여부는 조회하지 않습니다.
- [isBrowserProviderId()](/api/staging/3.0.0/site-api/i18n/ko/TextValidation/functions/isBrowserProviderId/) — 브라우저 카탈로그의 Provider id가 영문·숫자로 시작하고 허용 문자만 사용하며 최대 160자인지 검사합니다.
- [isBundleDefinition()](/api/staging/3.0.0/site-api/i18n/ko/Plugin/functions/isBundleDefinition/) — 코드로 구성한 Bundle을 얕게 판별합니다. kind와 providers/plugins 배열을 확인하며 두 배열 중 하나에는 항목이 있어야 합니다. 내부 manifest·권한·버전·진입 파일은 검증하지 않으므로 설치 보안 검사에 사용하면 안 됩니다.
- [isGitHubRepositoryPath()](/api/staging/3.0.0/site-api/i18n/ko/TextValidation/functions/isGitHubRepositoryPath/) — 추가 URL 경로 없이 영문·숫자·밑줄·점·하이픈으로 이루어진 owner/repository 형식인지 검사합니다. 저장소 존재 여부는 확인하지 않습니다.
- [isProviderIcon()](/api/staging/3.0.0/site-api/i18n/ko/TextValidation/functions/isProviderIcon/) — 입력이 문자열이고 262144자 이하이며 지원 이미지 소스 접두사를 사용하는지 검사합니다. 실제 이미지 디코딩은 별도 책임입니다.
- [isSiteLoginNavigation()](/api/staging/3.0.0/site-api/i18n/ko/SiteUtilities/functions/isSiteLoginNavigation/) — HTTP(S) 호스트와 pathname으로 로그인 이동을 판별합니다. 호스트는 앞의 www.를 무시하며 하위 도메인도 허용합니다. 경로는 완전 일치 또는 바로 뒤에 슬래시가 붙은 하위 경로만 일치합니다. 잘못된 URL과 다른 scheme은 false이며 query는 비교하지 않습니다.
- [matchesSiteUrlHost()](/api/staging/3.0.0/site-api/i18n/ko/SiteUtilities/functions/matchesSiteUrlHost/) — HTTP(S) 주소의 호스트가 허용 목록과 일치하는지 대소문자를 무시하고 검사합니다. 점 경계로 구분된 하위 도메인도 포함합니다. HTTP(S) 호스트 접두사가 없으면 false입니다. 완전한 URL 검증이나 사설망 접근 정책을 대신하지 않습니다.
- [normalizeShortFormVideoPublisher()](/api/staging/3.0.0/site-api/i18n/ko/ShortFormVideo/functions/normalizeShortFormVideoPublisher/) — 신뢰할 수 없는 게시자 데이터를 새 객체로 정리합니다. 공백을 제거한 id가 비어 있으면 undefined를 반환합니다. label이 없으면 id를 사용하고 handle의 공백도 제거합니다. imageUrl은 HTTPS 접두사가 있을 때만 유지하지만 주소를 완전히 검증하거나 이미지를 가져오지는 않습니다.
- [plugin()](/api/staging/3.0.0/site-api/i18n/ko/Decorators/functions/plugin/) — Plugin 생성자에 메타데이터와 복사한 providerIds/panels 배열을 동결하여 저장합니다. 빈 id는 오류입니다. 활성화하지 않고 같은 생성자를 반환하며 id는 Plugin manifest와 일치해야 합니다.
- [provider()](/api/staging/3.0.0/site-api/i18n/ko/Decorators/functions/provider/) — Provider 생성자에 런타임 메타데이터의 동결된 복사본을 부착하고 같은 생성자를 반환합니다. 인스턴스를 만들거나 manifest 권한을 부여하지 않습니다. 메타데이터 속성은 다시 쓰거나 재정의할 수 없습니다.
- [readShortFormVideoAutoAdvance()](/api/staging/3.0.0/site-api/i18n/ko/ShortFormVideo/functions/readShortFormVideoAutoAdvance/) — 자동 넘김 설정이 boolean이면 그 값을 반환하고, 아니면 defaultValue를 반환합니다. defaultValue의 기본값은 true입니다. 설정을 저장하거나 재생 상태를 바꾸지는 않습니다.
- [readShortFormVideoBannedPublishers()](/api/staging/3.0.0/site-api/i18n/ko/ShortFormVideo/functions/readShortFormVideoBannedPublishers/) — 차단 게시자 설정이 배열이면 그 배열을 반환하고 아니면 빈 배열을 반환합니다. 항목별 유효성을 검사하거나 원본 배열을 복사하지 않습니다.
- [resolveLocaleVariant()](/api/staging/3.0.0/site-api/i18n/ko/SiteUtilities/functions/resolveLocaleVariant/) — locale의 언어 부분을 대소문자와 하이픈·밑줄 구분에 관계없이 읽어 ko 또는 ja 값을 고릅니다. 해당 값이 없거나 다른 언어면 default를 사용합니다. 결과는 복사본이 아니라 원래 값의 참조입니다.
- [resolveShortFormVideoCommand()](/api/staging/3.0.0/site-api/i18n/ko/ShortFormVideo/functions/resolveShortFormVideoCommand/) — 표준 숏폼 action 네 가지를 previous, next, announce, ban 명령으로 변환합니다. 다른 handler가 처리할 수 있도록 알 수 없는 action에는 undefined를 반환합니다.
- [resolveWebExtensionProvider()](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/functions/resolveWebExtensionProvider/) — URL과 일치하는 선언 도메인 중 가장 긴 것을 선택하고 동률이면 Provider id 순으로 결정합니다. 잘못된 URL, 비HTTP(S), 인증정보, 비기본 포트, 8192자를 넘는 주소는 undefined입니다.
- [serializePageInjection()](/api/staging/3.0.0/site-api/i18n/ko/SiteUtilities/functions/serializePageInjection/) — 독립적으로 실행 가능한 함수를 page.execute 또는 page.register에 전달할 JavaScript 호출 문자열로 만듭니다. 실행은 하지 않습니다. 클로저와 import는 전달되지 않으므로 DOM 의존성은 페이지 안에서 해결해야 합니다.
- [serializePageInjectionWithOptions()](/api/staging/3.0.0/site-api/i18n/ko/SiteUtilities/functions/serializePageInjectionWithOptions/) — 함수 호출 문자열과 JSON.stringify로 직렬화한 options를 결합합니다. 실행하거나 클로저를 전달하지 않습니다. 순환 참조와 bigint는 오류를 발생시키며 나머지 비지원 값은 JSON 직렬화 규칙을 따릅니다.
- [setRequestHeader()](/api/staging/3.0.0/site-api/i18n/ko/SiteUtilities/functions/setRequestHeader/) — 전달한 헤더 객체를 직접 수정합니다. 대소문자만 다른 기존 이름이 있으면 첫 번째 이름을 재사용합니다. 요청을 전송하거나 값의 안전성을 검사하지 않으므로 호출자가 대상과 값을 검증해야 합니다.
- [validateWebExtensionBrowserResult()](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/functions/validateWebExtensionBrowserResult/) — 브라우저 action 결과가 ok: true와 허용된 clipboard 문자열만 포함하는지 검사합니다. 클립보드 권한이 없거나 16384자를 넘으면 오류입니다. 임의 명령·코드를 실행하는 결과는 허용하지 않습니다.
- [validateWebExtensionDescriptor()](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/functions/validateWebExtensionDescriptor/) — 브라우저 adapter와 앱 양쪽에서 descriptor를 검증합니다. 버전, action 정의, 설정 참조, context, DOM 규칙 중 하나라도 유효하지 않으면 예외를 발생시킵니다. 성공 시 원본 값을 변경하지 않고 TypeScript 타입을 좁힙니다.
- [validateWebExtensionProviders()](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/functions/validateWebExtensionProviders/) — Provider 카탈로그 배열의 식별자 중복, 표시 이름, 호스트, 아이콘과 descriptor를 검증합니다. 잘못된 항목은 예외입니다. Provider 개수 자체에는 상한을 두지 않습니다.
- [webAuthenticationPolicy()](/api/staging/3.0.0/site-api/i18n/ko/SiteUtilities/functions/webAuthenticationPolicy/) — 웹 OAuth를 Provider Session을 공유하는 자식 창에서 처리합니다. 주 Viewer로 보내면 opener·callback 흐름이 끊길 수 있고, 시스템 브라우저로 보내면 결과를 받아야 할 Electron Session이 분리됩니다.
- [webExtensionItemTitle()](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/functions/webExtensionItemTitle/) — 완전한 locale, 기본 언어, 같은 언어의 다른 지역 번역, 기본 title 순으로 표시 문구를 찾습니다. 빈 번역은 다음 후보로 넘어갑니다.
- [webExtensionPermissionKey()](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/functions/webExtensionPermissionKey/) — 권한 동의 비교용 문자열을 만듭니다. 호스트·action handler·클립보드·DOM 사용 여부·설정 key를 정렬해 반영합니다. 문구·아이콘 같은 표시 변경만으로는 기존 동의를 무효화하지 않습니다.
- [webExtensionSettings()](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/functions/webExtensionSettings/) — 사용자가 선택한 설정 객체에 선언된 boolean key만 있는지 검증하고 누락된 key는 Provider 기본값으로 채운 새 객체를 반환합니다. 알 수 없는 key나 boolean이 아닌 값은 오류입니다.
- [webPopupPolicy()](/api/staging/3.0.0/site-api/i18n/ko/SiteUtilities/functions/webPopupPolicy/) — popup과 opener를 사용하는 로그인 흐름을 유지합니다. 빈 주소, about:blank, HTTP(S)는 popup을, 다른 scheme은 deny를 반환합니다. 신뢰 호스트를 검증하는 것이 아니라 scheme 접두사만 검사합니다.
