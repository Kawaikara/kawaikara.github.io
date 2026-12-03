# kawaikara.github.io

KawaiChen과 Astro로 만든 Kawaikara 공식 웹사이트입니다.

## 로컬 실행

```sh
pnpm install
pnpm dev
```

## KawaiChen 프레임워크 연결

문서 셸, 선택기와 같은 재사용 가능한 Astro UI는 이 저장소에 복제하지 않고 KawaiChen에서 가져옵니다. 이 저장소에는 Kawaikara의 버전·채널·검색 인덱스·번역 설정과 콘텐츠만 둡니다.

배포에서는 `package.json`과 `pnpm-lock.yaml`에 KawaiChen의 불변 Git 커밋을 고정합니다. 따라서 별도 로컬 폴더 없이 `pnpm install --frozen-lockfile`로 설치할 수 있습니다. 공통 UI 변경은 KawaiChen 저장소에 먼저 push한 후 의존성 커밋과 lockfile을 함께 갱신합니다.

## 공유 링크

지원 사이트 URL을 인코딩해 `/open/` 페이지에 전달합니다.

```text
https://kawaikara.faby.day/open/?url=https%3A%2F%2Fchzzk.naver.com%2Flive%2F...
```

## 배포와 도메인

`main` 브랜치에 push하면 GitHub Actions가 Node 24와 pnpm으로 정적 사이트를 빌드하여 GitHub Pages에 배포합니다. Actions 화면에서 수동 실행도 가능합니다.

- GitHub 저장소 **Settings → Pages → Source**: **GitHub Actions**
- **Custom domain**: `kawaikara.faby.day`
- DNS CNAME: `kawaikara.faby.day` → `kawaikara.github.io`
- 인증서 발급 후 **Enforce HTTPS** 활성화

Astro의 기본 `site`와 Actions의 `PUBLIC_SITE_URL`은 `https://kawaikara.faby.day`입니다. `public/CNAME`에도 도메인을 기록하지만 Actions 배포의 실제 도메인 연결은 GitHub Pages 설정에서 관리합니다.

## Locale

- 지원 언어: 한국어(`ko`), 영어(`en`), 일본어(`ja`)
- 우선순위: `?lang=` → 저장된 사용자 선택 → 브라우저/운영체제 locale → 한국어
- 헤더에서 `자동`을 선택하면 저장값을 지우고 기기 locale을 다시 감지합니다.
- 선택 언어는 `localStorage`의 `kawaikara-locale`에 저장되며 `/open/?url=…`의 주소 파라미터와 함께 사용할 수 있습니다.

## 문서 작성

`src/pages/docs/`의 문서는 Astro 페이지 대신 MDX로 작성합니다. frontmatter에서 KawaiChen 기반 공통 레이아웃과 locale metadata를 지정합니다.

```mdx
---
layout: ../../../layouts/DocsPageLayout.astro
title: 문서 제목 · Kawaikara Docs
description: 문서 설명
titleKey: meta.docs.example.title
descriptionKey: meta.docs.example.description
---

import I18n from '../../../components/I18n.astro';

# <I18n keyName="docs.example.title">문서 제목</I18n>

본문은 **Markdown** 문법으로 작성합니다.
```

### 문서 Snapshot 경계

App, Site API, Bundle 계약과 Built-in Bundle 구현은 하나의 App 문서 Snapshot으로
생성합니다. 문서 Selector는 App의 채널과 버전만 사용하며, Site API와 Bundle
버전은 선택된 App이 포함한 Component 정보로 표시합니다. 따라서 App 버전을 바꾸면
모든 소스 문서가 같은 Commit 기준으로 함께 바뀝니다.

Artifact 구조, 번역 Sidecar, 무결성 및 Action 전달 규칙은
[`docs/DOCUMENTATION_EXPORT_V1.md`](docs/DOCUMENTATION_EXPORT_V1.md)에 정의되어 있고,
기계 검증 Schema는
[`schemas/documentation-export-v1.schema.json`](schemas/documentation-export-v1.schema.json)에
있습니다.

### 앱 태그 문서 가져오기

Importer는 APP 설계 문서, 전체 내부 API, 같은 App Checkout의 Site API, Bundle
계약과 Built-in Sites를 한 번에 가져옵니다. `stable`은 Git 태그를, `staging`은
로컬 작업 트리를 사용할 수 있습니다. 공개 Snapshot은 선택한 App Commit에 포함된
모든 Section을 원자적으로 생성해야 합니다. 원본 앱 checkout에 의존성을 먼저 설치하세요.
Git ref를 가져올 때는 임시 checkout에서 `build:packages`가 있으면 실행하여
타입 분석에 필요한 생성 소스를 준비합니다. `working-tree` 모드에서는 앱에서
`pnpm build:packages`를 먼저 실행해야 합니다. TypeDoc과 Markdown 플러그인은 이 사이트의 동일한 설치본을 사용하되,
TypeScript는 앱 checkout에서 로드합니다. 이렇게 해야 앱과 같은 DOM 타입으로
검사하면서 TypeDoc의 reflection 인스턴스도 중복되지 않습니다.

```sh
pnpm docs:import --source ../kawaikara/dev3 --ref v2.3.1 --channel stable
pnpm docs:import --source ../kawaikara/dev3 --ref working-tree --channel staging --version 3.0.0 --default
```

생성 결과는 `src/content/reference/<channel>/<app-version>/`에 저장됩니다. 버전
선택기는 `src/data/documentation-versions.json`을 사용하며, 각 App Snapshot에
포함된 Site API와 Bundle 버전은 Section Metadata로 별도 표시합니다.

## 문서 갱신과 웹 배포의 차이

문서 생성은 `pnpm docs:import`로 실행합니다. 현재 Pages workflow는 이 명령을 자동 실행하거나 앱 저장소를 checkout하지 않습니다.

1. 앱 저장소의 `docs/Developer`(구버전은 `docs`)와 `docs/build` Markdown을 가져옵니다.
2. 같은 앱 소스의 `src`(구버전은 `typescript_src`), `packages/site-api`, `packages/builtin-sites`를 TypeDoc으로 분석합니다. 타입·함수·클래스 선언과 문서 주석을 Markdown 레퍼런스로 생성합니다.
3. 결과를 `src/content/reference/<channel>/<version>/`에 저장하고 `src/data/documentation-versions.json`의 버전·메뉴 정보를 갱신합니다.
4. 생성 결과를 이 저장소의 `main`에 commit/push하면 Actions가 `pnpm build`로 정적 HTML을 만들고 GitHub Pages에 배포합니다.

현재 `stable/2.3.1`은 태그 기반 스냅샷이고 `staging/3.0.0`의 Dev Preview는 `src/data/documentation-versions.json`의 `sourceCommit`에 기록된 앱 Git 커밋을 기준으로 생성한 스냅샷입니다. 앱의 코드·주석만 수정해 push해도 웹 문서가 자동으로 갱신되지는 않습니다. 문서 갱신에는 importer 재실행과 생성 결과의 push가 필요합니다.

배포 시 최근 성공한 두 배포의 `_astro` 파일도 유지합니다. 캐시된 HTML이나 이미 열린 문서가 이전 CSS·JavaScript를 요청할 때 404로 화면이 깨지는 것을 줄입니다. 현재 빌드 자산 목록을 별도로 기록하여 이전 자산이 무한히 누적되지 않게 합니다. 이 보존 범위보다 오래된 탭은 새로고침이 필요할 수 있습니다.

### Bundle 개발자 가이드

Site API 사용법의 원본은 앱 저장소 `docs/Developer/BundleAuthoring/`이며,
한국어 번역은 `docs/Developer/i18n/ko/BundleAuthoring/`에 있습니다. 앱에서
`pnpm docs:bundles:check`로 예제를 검사한 뒤 위 `docs:import` 명령으로 해당 앱
스냅샷 전체를 가져옵니다. 생성된 가이드만 수동으로 복사하지 않습니다.

가이드가 포함된 기본 스냅샷에서는 문서 홈에 **번들 개발자 가이드** 카드가
표시됩니다. Staging 3.0.0의 시작 경로는
`/docs/staging/3.0.0/app/BundleAuthoring/`이며 한국어는
`/docs/staging/3.0.0/app/i18n/ko/BundleAuthoring/`입니다. 앱 버전·언어 선택과
검색은 기존 문서 경로를 사용합니다. 가이드가 없는 이전 스냅샷에는 새 경로를
억지로 만들지 않습니다. 배포 전 `pnpm check`, `pnpm build`를 실행하세요.

`pnpm build && pnpm docs:links`는 생성된 HTML의 Site API 링크가 실제 상세
페이지를 가리키는지 검사합니다. 가이드의 루트 링크뿐 아니라 카테고리·타입 간
참조도 확인하므로, importer와 Astro의 경로 정규화가 어긋나면 실패합니다.

### Site API 한국어 번역

앱의 `docs/Developer/Documentation/Translations/site-api.ko.json`은 원문 주석과
한국어 설명을 연결합니다. 앱에서 `pnpm docs:api:check`로 모든 주석의 번역을
검사합니다. importer는 같은 소스로 영어·한국어 TypeDoc 페이지를 생성하며,
번역하지 못한 설명이 있으면 스냅샷 교체 전에 실패합니다. 한국어 API 경로는
`/api/<channel>/<version>/site-api/i18n/ko/`입니다. 언어 선택은 동일 심볼의
번역 페이지로 연결하며 코드 식별자·시그니처는 번역하지 않습니다.

Provider·Plugin·페이지 pipeline의 상세 문서에서는 해당 앱 버전의 생명주기
가이드로 이동할 수 있습니다. 원문 설명 수정 시 번역 key와 내용을 함께 갱신하세요.
`pnpm test`는 번역 누락·태그 손실 감지와 예제·심볼 참조 보존을 검증합니다.

번들 개발 문서는 `BundleAuthoring`(시작 가이드)과 `Plugins`(상세 계약)를
별도의 **Bundle 개발** 목차로 표시합니다. APP 목차에는 앱 설계 문서가 남습니다.
Plugin 전용 Bundle 예제와 생명주기 그림도 앱 저장소에서 가져옵니다.
Mermaid는 한 번의 `run` 호출로 페이지의 그림을 렌더링합니다. 기본적으로 전체
그림을 본문 폭에 맞추며, **원본 크기로 보기**를 누르면 그림 영역 안에서 가로
스크롤하며 읽을 수 있습니다. **본문 폭에 맞추기**로 전체 보기로 돌아옵니다.

### 자동 생성 문서에 보충 설명 추가하기

`src/content/reference/`는 importer가 교체하는 생성 결과입니다. 직접 작성한
설명·예제·Mermaid 그림은 **`src/content/api-notes/`**에 보관하세요.
`target`에 채널·앱 버전을 포함한 영어 API 공개 경로, `locale`에 `ko`/`en`/`ja`,
`title`에 번역된 설명 제목을 지정합니다. 빌드할 때 해당 API 페이지에 합쳐지며
재가져오기에도 파일이 유지됩니다. 잘못된 대상과 같은 언어의 중복 등록은 빌드 오류입니다.
새 앱 버전에는 검토 후 파일을 복사하고 target을 명시적으로 바꿉니다.

[작성 가이드 원본](src/pages/docs/contributing.mdx)은 사이트 `/docs/contributing/`에서
세 언어로 볼 수 있습니다. 실제 예시는
[src/content/api-notes/staging-3.0.0/abstract-url-provider.ko.md](src/content/api-notes/staging-3.0.0/abstract-url-provider.ko.md)입니다.

목차와 문서 홈은 APP → Bundle 순서입니다. 문서명과 탐색 항목 번역은
`src/i18n/documentation.ts`에서 관리합니다. 코드 식별자는 유지하고, 본문 번역이
없는 문서는 원문 안내를 표시합니다. 일본어 보충 문서가 있다고 해서 API 본문
전체가 일본어로 번역된 것으로 표시하지 않습니다.
