# Unholy Diver - 홈페이지 제작 프레임워크 최종 PRD v2

**생성일:** 2026-04-24  
**상태:** REVISED v3 (Critic 2차 ITERATE 전항목 반영)  
**단일 권위 문서** — 이전 계획서들은 `.omc/plans/` 상단에 DEPRECATED 표시됨

---

## RALPLAN-DR 요약

### Principles
1. **Progressive Disclosure** - 준개발자는 JSON 한 파일만 보고, 고급 개발자는 컴포넌트까지 내려갈 수 있다
2. **Convention over Configuration** - 설정 생략 시에도 합리적 기본값으로 동작
3. **Static-First, Islands for Interaction** - 기본은 정적 HTML, 동적 기능만 React 아일랜드로 탑재
4. **Content as Data** - 콘텐츠는 JSON/Markdown으로 선언, 컴포넌트에 하드코딩 없음
5. **Korea-first** - Pretendard 폰트, 네이버/카카오 SEO, 사업자정보 푸터, 개인정보처리방침이 기본 제공

### Decision Drivers
1. **타겟 사용자 접근성** - 개발 경험 있는 준개발자/프리랜서 퍼블리셔가 30분 내 사이트 가동 가능
2. **한국 시장 특화** - 범용 Astro 스타터 대비 차별화, 국내 법적 요구사항 포함
3. **SEO + 성능** - Lighthouse 4개 항목 모두 90+, Core Web Vitals 통과

### Viable Options

#### 옵션 A: Astro 4.x + React 18 아일랜드 (채택)
- **Pros**: 정적 최적화, Content Collections, 아일랜드로 동적 기능, Tailwind 테마 자유도
- **Cons**: 풀스택 기능은 외부 어댑터 필요 (홈쇼핑 결제, 커뮤니티 글쓰기)
- **채택 이유**: Driver #1(접근성)과 #3(성능)에서 명확 우위. v1 범위(정적 2종)에서 단점 없음

#### 옵션 B: Next.js App Router
- **Pros**: 풀스택, Vercel 원클릭, React 단일 멘탈모델
- **Cons**: 정적 사이트에 오버엔지니어링, 초기 JS 페이로드 큼, 일반인 콘텐츠 관리 불리
- **기각 이유**: v1 범위 내 장점이 발현되지 않음

### Pre-mortem (실패 시나리오 5개)
1. **시나리오 A**: Phase 0 스파이크에서 shadcn/ui가 Astro 4.x와 근본 호환 불가 판명 → React 아일랜드 전용으로 한정하고 Radix-UI를 직접 래핑. Phase 1 일정 3일 연장 허용 (스파이크 재실시 포함)
2. **시나리오 B**: Pretendard 라이선스 변경 → Noto Sans KR(Google Fonts) 기본 fallback 사전 준비, 모든 폰트 참조는 단일 설정 변수 경유
3. **시나리오 C**: 네이버 지도 API 정책 변경 → OpenStreetMap/Leaflet 어댑터로 즉시 전환 가능한 `MapAdapter` 인터페이스 설계
4. **시나리오 D**: npm 패키지명 `unholy-diver` 또는 `create-unholy-diver`가 이미 선점되어 있음 → open-questions.md #1 해결 전에 Phase 4 npm 배포 단계에 진입하지 않음. 대체 스코프: `@unholydiver/create`
5. **시나리오 E**: Phase 3 베타 사용자 5명 모집 실패 → 모집 채널(개발자 커뮤니티 Discord/오픈카톡)을 Phase 1 시작 시 동시 준비. 모집 실패 시 내부 3명으로 기준 완화하되 Success Metric 기준도 "30분 → 45분"으로 조정

---

## 1. 타겟 사용자 정의 (C2 해소)

| 구분 | 설명 |
|------|------|
| **주 타겟** | 프리랜서 퍼블리셔, 준개발자, 디자이너 겸 개발자 |
| **사용 가능 능력** | HTML/CSS 기초 이해, JSON 편집 가능, npm/Node 설치 경험 |
| **기대 소요 시간** | 처음 사용 시 30분 내 dev server 기동, 1일 내 배포 가능 |
| **excluded 타겟** | 코딩 경험 전무인 일반인 (v2에서 웹 에디터 UI 추가 시 재검토) |
| **Success Metric** | 타겟 프로필 5명 베타 테스트: 30분 내 company 템플릿 dev 기동 성공률 100% |

---

## 2. v1 범위 정의 (C3 해소)

### v1 포함 (8-10주)
- **템플릿 2종**: `company` (회사 홈페이지), `institution` (기관 소개)
- **CLI**: `npx create-unholy-diver`
- **공통 패키지**: `@unholy-diver/core`, `@unholy-diver/theme`
- **한국 법적 패키지**: `@unholy-diver/kr-compliance`
- **블록 5종**: Hero, Features, CTA, ContactForm, FAQ

### v2 Experimental (이후, 별도 릴리즈)
- **템플릿**: `homeshopping`, `community` (각각 "[BETA]" 표식)
- **어댑터**: Snipcart, Giscus, Supabase
- **블록 추가**: ProductGrid, CartDrawer, PostFeed, BoardList

### v3+ Roadmap
- 웹 기반 설정 UI (비주얼 에디터)
- `@unholy-diver/adapter-*` 플러그인 생태계
- CMS 통합 (Decap CMS, Tina)

---

## 3. 기술 스택

| 레이어 | 선택 | 버전 |
|--------|------|------|
| 메타 프레임워크 | Astro | 4.x (5.x는 호환성 검증 후 v2 마이그레이션) |
| UI 런타임(아일랜드) | React | 18 |
| 스타일링 | Tailwind CSS | 3.x |
| 컴포넌트 | shadcn/ui | latest (React 아일랜드 전용) |
| 폰트 | Pretendard Variable | self-hosted (CDN fallback Noto Sans KR) |
| 아이콘 | lucide-react | latest |
| 폼 | react-hook-form + zod | latest |
| 콘텐츠 | Astro Content Collections | Astro 4 내장 |
| 검색 | Pagefind | latest |
| 상태 | nanostores | latest |
| 테스트 | Vitest + Playwright | latest |
| CLI | commander + prompts + degit | latest |
| 패키지 관리 | pnpm workspaces | 8.x |

**Phase 0 스파이크 (구현 전 필수)**: Astro 4 + React 18 + Tailwind 3 + shadcn/ui 통합 hello world 검증

---

## 4. 디렉토리 구조

```
unholy-diver/
├── packages/
│   ├── cli/                      # create-unholy-diver
│   │   ├── src/
│   │   │   ├── index.ts          # commander 진입점
│   │   │   ├── prompts.ts        # 인터랙티브 설정
│   │   │   └── scaffold.ts       # degit 기반 템플릿 복사
│   │   └── package.json
│   ├── core/                     # @unholy-diver/core
│   │   ├── src/
│   │   │   ├── components/       # Header, Footer, SEOHead, Navigation
│   │   │   ├── layouts/          # BaseLayout, PageLayout
│   │   │   ├── blocks/           # Hero, Features, CTA, ContactForm, FAQ
│   │   │   ├── contracts/        # ← 오버라이드 계약 타입 (M2 해소)
│   │   │   │   ├── HeroBlock.ts
│   │   │   │   ├── FeaturesBlock.ts
│   │   │   │   ├── CTABlock.ts
│   │   │   │   ├── ContactFormBlock.ts
│   │   │   │   ├── FAQBlock.ts
│   │   │   │   └── index.ts      # 모든 계약 re-export
│   │   │   └── config/
│   │   │       ├── types.ts      # SiteConfig 타입 + defineConfig
│   │   │       ├── defaults.ts   # 타입별 기본값
│   │   │       └── schema.json   # JSON Schema (IDE 자동완성)
│   │   └── package.json
│   ├── theme/                    # @unholy-diver/theme
│   │   ├── src/
│   │   │   ├── themes/
│   │   │   │   ├── default.css
│   │   │   │   ├── dark.css
│   │   │   │   └── warm.css
│   │   │   └── tokens.ts         # CSS 변수 → Tailwind 연결
│   │   └── package.json
│   └── kr-compliance/            # @unholy-diver/kr-compliance (M3 해소)
│       ├── src/
│       │   ├── components/
│       │   │   ├── BusinessFooter.astro   # 사업자번호/통신판매업
│       │   │   └── CookieBanner.astro     # GDPR/개인정보
│       │   ├── seo/
│       │   │   ├── NaverSEO.astro         # 네이버 웹마스터 메타태그
│       │   │   └── KakaoOG.astro          # 카카오 오픈그래프
│       │   └── templates/
│       │       ├── privacy-policy.md      # 개인정보처리방침 스텁
│       │       └── terms-of-service.md    # 이용약관 스텁
│       └── package.json
├── templates/
│   ├── company/                  # 회사 홈페이지 (v1)
│   │   ├── src/
│   │   │   ├── pages/
│   │   │   ├── content/          # MDX 콘텐츠 컬렉션
│   │   │   └── overrides/        # 사용자 컴포넌트 오버라이드 영역
│   │   ├── site.config.json      # 주 설정 파일 (JSON Schema 적용)
│   │   ├── astro.config.mjs
│   │   └── package.json
│   ├── institution/              # 기관 소개 (v1)
│   ├── homeshopping/             # [BETA] 홈쇼핑 (v2)
│   └── community/                # [BETA] 커뮤니티 (v2)
├── apps/
│   └── docs/                     # Starlight 문서 사이트
├── pnpm-workspace.yaml
└── package.json
```

---

## 5. 설정 파일 (site.config.json)

```jsonc
{
  "$schema": "./.unholy-diver/schema.json",
  "frameworkVersion": "^1.0.0",
  "type": "company",

  "site": {
    "name": "우리 회사",
    "tagline": "함께 성장하는 기업",
    "description": "최고의 서비스를 제공합니다",
    "url": "https://example.com",
    "language": "ko-KR"
  },

  "theme": {
    "preset": "default",
    "primaryColor": "#2563eb",
    "fontFamily": "Pretendard"
  },

  "header": {
    "type": "sticky",
    "nav": [
      { "label": "소개", "href": "#about" },
      { "label": "서비스", "href": "#services" },
      { "label": "연락처", "href": "#contact" }
    ]
  },

  "footer": {
    "type": "detailed"
  },

  "sections": [
    { "id": "hero",     "enabled": true,  "variant": "centered" },
    { "id": "features", "enabled": true,  "variant": "grid" },
    { "id": "cta",      "enabled": true },
    { "id": "contact",  "enabled": true,  "variant": "form" },
    { "id": "faq",      "enabled": false }
  ],

  "kr": {
    "businessNumber": "123-45-67890",
    "onlineBusinessNumber": "제2025-서울강남-00001호",
    "naverSiteVerification": "YOUR_NAVER_KEY",
    "kakaoSDK": "YOUR_KAKAO_KEY"
  }
}
```

**JSON Schema 기반 IDE 자동완성**: VSCode에서 `$schema` 필드로 필드명/타입/허용값 힌트 자동 제공

**`frameworkVersion` 필드 semantics**: `@unholy-diver/core`의 config loader가 이 값을 읽어 현재 설치된 core 버전과 semver 비교 수행. minor 불일치 시 CLI 경고 출력, major 불일치 시 빌드 에러 + migration guide URL 안내. 필드 생략 시 경고만 발생하고 빌드는 계속 진행.

---

## 6. 오버라이드 계약 시스템 (M2 해소)

```typescript
// packages/core/src/contracts/HeroBlock.ts
export interface HeroBlockProps {
  title: string
  subtitle?: string
  ctaText?: string
  ctaHref?: string
  image?: { src: string; alt: string }
  variant: "centered" | "split" | "video"
}
// 오버라이드 시 이 타입을 반드시 구현해야 함

// templates/company/src/overrides/HeroBlock.astro
// @override-contract: HeroBlockProps
// 이 주석이 없으면 `unholy-diver doctor`가 경고
```

**`unholy-diver doctor` 명령어**: 오버라이드 파일의 props 시그니처가 최신 계약과 일치하는지 검증

---

## 7. 블록 호환성 매트릭스 (M1 해소)

| 블록 | company | institution | homeshopping | community |
|------|---------|-------------|--------------|-----------|
| Hero | ✅ | ✅ | ✅ | ✅ |
| Features | ✅ | ✅ | ❌ | ✅ |
| CTA | ✅ | ✅ | ✅ | ✅ |
| ContactForm | ✅ | ✅ | ❌ | ❌ |
| FAQ | ✅ | ✅ | ✅ | ❌ |
| ProductGrid | ❌ | ❌ | ✅ (v2) | ❌ |
| CartDrawer | ❌ | ❌ | ✅ (v2) | ❌ |
| PostFeed | ❌ | ✅ | ❌ | ✅ (v2) |

호환되지 않는 블록을 `sections[]`에 추가하면 빌드 타임 에러 발생

---

## 8. 구현 단계 (C4 해소 - 1인 기준 현실적 타임라인)

### Phase 0: 스파이크 (Week 1, 3일)
- [ ] Astro 4 + React 18 + Tailwind 3 + shadcn/ui Button 통합 동작 확인
- [ ] `@tailwindcss/typography`, `@astrojs/react` 플러그인 호환성 확인
- [ ] pnpm workspace 기본 구조 초기화
- **AC**: `localhost:4321`에서 shadcn Button 컴포넌트가 렌더링됨

### Phase 1a: 공통 기반 (Week 2-3)
- [ ] `@unholy-diver/core` 패키지 초기화
- [ ] Header, Footer, SEOHead, Navigation Astro 컴포넌트 (mobile-first 반응형)
- [ ] BaseLayout, PageLayout
- [ ] `SiteConfig` 타입 + JSON Schema 생성 + `frameworkVersion` 검증 로직
- [ ] CSS 변수 기반 테마 시스템 (default/dark/warm)
- [ ] `@unholy-diver/kr-compliance` (BusinessFooter, NaverSEO, KakaoOG, privacy MD)
- [ ] 오버라이드 계약 타입 5종 export (`contracts/` 5개 파일)
- **AC**: `packages/core` 빌드 통과, Header/Footer Storybook 또는 standalone Astro 페이지에서 렌더링 확인

### Phase 1b: 블록 구현 (Week 4-5)
- [ ] 블록 5종 구현 (Hero, Features, CTA, ContactForm, FAQ) — 각 2 variant
- [ ] 블록 호환성 매트릭스 빌드 타임 검증 로직
- [ ] `doctor` MVP: `@override-contract` 주석 누락 시 경고 출력 (Astro 파일 정규식 파싱)
- **AC**: 블록 5종이 `sections[]` 배열 설정으로 company 미리보기 페이지에 정상 렌더링, doctor MVP 동작 확인

### Phase 2: 템플릿 완성 (Week 4-6)
- [ ] `templates/company` 완성 (5개 섹션, content collections)
- [ ] `templates/institution` 완성 (조직도, 공지사항, 자료실 섹션)
- [ ] `packages/cli` 구현 (commander + prompts + degit)
  - `npx create-unholy-diver my-site --type company`
  - 인터랙티브 모드: 이름/타입/테마/언어 선택
- [ ] Vercel/Netlify/GitHub Pages 배포 어댑터 설정
- **AC**: CLI로 생성한 company 프로젝트가 Vercel에 배포됨, 공개 URL 접근 가능

### Phase 3: 품질 & 문서 (Week 7-8)
- [ ] Vitest 단위 테스트 (config loader, schema 검증)
- [ ] Playwright E2E (company/institution 핵심 플로우)
- [ ] 시각 회귀 테스트 (Playwright screenshot diff)
- [ ] axe-core 접근성 자동화 (CI gate: 0 critical violations)
- [ ] size-limit 번들 예산 (초기 JS < 60KB gzip)
- [ ] `apps/docs` Starlight 문서 기본 구조
- [ ] GitHub Actions CI (lint + test + build)
- [ ] `unholy-diver doctor` v1 완성: TS AST 기반 Props 시그니처 검증, contract diff 출력, exit code 1 on mismatch (전담 5일)
  - 입력: `templates/*/src/overrides/*.astro`
  - 출력: `✓ HeroBlock contract OK` / `✗ FeaturesBlock: missing prop 'subtitle'`
  - exit code: 0(정상), 1(mismatch), 2(주석 누락)
- **AC**: CI 전체 통과, WCAG 2.1 AA axe-core 0 critical, Lighthouse Desktop 4항목 90+(index 페이지 기준), 타겟 사용자 5명 베타 테스트 성공
  - **"30분" 측정 기준**: `git clone` 완료 시점 ~ `localhost:4321`에서 company 템플릿이 보이고 `site.name` 수정이 HMR 반영되는 시점. 환경: Node 20 LTS, Wi-Fi 20Mbps+. 모집 실패 시 시나리오 E 대응

### Phase 4: v1 릴리즈 (Week 9-10 버퍼 포함)
- [ ] npm 배포 (`@unholy-diver/core`, `create-unholy-diver`)
- [ ] Semver 정책 문서화 (BREAKING 정책 + migration guide 템플릿)
- [ ] 4개 데모 사이트 공개 URL (company/institution은 완성, homeshopping/community는 "[BETA]")
- [ ] `CHANGELOG.md` + `CONTRIBUTING.md`

---

## 9. 수용 기준 (테스트 가능)

| 기준 | 측정 방법 | 통과 조건 |
|------|-----------|-----------|
| 30분 기동 | 베타 5인, git clone ~ HMR 반영 시간 측정 (Node 20, Wi-Fi 20Mbps+) | 5/5 성공 (시나리오 E 대응 가능) |
| Lighthouse | lighthouse-ci, Desktop, index 페이지 | 4항목(성능/SEO/접근성/Best Practices) 모두 90+ |
| 초기 JS | size-limit CI gate | < 60KB gzip |
| 접근성 | axe-core Playwright, WCAG 2.1 AA | critical 0건 |
| E2E | Playwright | company/institution 핵심 플로우 통과 |
| 한국 SEO | 빌드 결과 HTML 파싱 | 네이버/카카오 메타태그 존재 |
| 오버라이드 안전성 | `doctor` 명령어 (exit code 1) | contract mismatch 감지 |
| 배포 | Vercel 자동 배포 | 공개 URL HTTP 200 응답 |
| Semver 정책 | CONTRIBUTING.md 존재 | MAJOR breaking 정책 1-2줄 이상 기재 |

---

## 10. ADR 요약

### ADR-001: Astro 4.x 채택 (Next.js 기각)
- **결정**: Astro 4.x
- **이유**: v1 범위(정적 2종 템플릿)에서 SEO/성능/접근성 모두 우위. Next.js 풀스택 장점이 v1에서 발현되지 않음
- **결과**: 풀스택 기능은 v2 어댑터로 위임
- **후속**: Astro 5.x 호환성 스파이크를 v2 시작 시점에 재실시

### ADR-002: v1 범위 = company + institution
- **결정**: homeshopping/community를 v2 BETA로 연기
- **이유**: 동적 데이터(상품/게시글)가 필요한 타입은 정적 빌드의 철학(Principle 3, 5)과 충돌. v1 품질 보증 불가
- **결과**: 마케팅에서 "4종 지원"은 "v1: 2종 안정, v2: 4종 (2종 BETA)"로 정직하게 표현
- **후속**: v2에서 Snipcart/Giscus 어댑터 설계 시 이 ADR 재검토

### ADR-003: JSON 설정 파일 (TypeScript 포기)
- **결정**: `site.config.json` (JSON Schema 기반 IDE 자동완성)
- **이유**: Critic C2 - TypeScript 파일 편집은 타겟 사용자(준개발자)에게도 장벽. JSON Schema로 타입 안전성을 유지하면서 진입장벽 낮춤
- **결과**: 고급 커스텀은 `astro.config.mjs` 직접 편집(L3 이상)
- **후속**: v2에서 웹 에디터 UI가 이 JSON을 GUI로 편집

### ADR-004: 한국 시장 특화 패키지 필수화
- **결정**: `@unholy-diver/kr-compliance`를 core 의존성으로 기본 포함
- **이유**: 한국 법적 요구사항(사업자정보, 개인정보처리방침, 쿠키 배너)과 네이버/카카오 SEO는 국내 시장 차별화의 핵심
- **결과**: Pretendard 폰트, 네이버 웹마스터 메타, 카카오 오픈그래프가 기본 활성화
- **후속**: 개인정보보호법 개정 시 패키지 업데이트

---

## 11. 위험 완화

| 위험 | 확률 | 영향 | 완화 |
|------|------|------|------|
| shadcn/ui Astro 4 호환 문제 | 중 | 고 | Phase 0 스파이크로 선제 검증 |
| Pretendard 라이선스 변경 | 저 | 중 | Noto Sans KR fallback 항상 준비 |
| 네이버 지도 API 정책 변경 | 중 | 중 | MapAdapter 인터페이스로 추상화 |
| variant 폭발 | 고 | 중 | v1 블록당 최대 2 variant, ADR 필요 |
| 템플릿 업데이트 오버라이드 파괴 | 중 | 고 | contracts/ 타입 + doctor 명령어 |
| 8주 일정 초과 (1인 기준) | 고 | 중 | 범위 축소(2종)로 이미 조정, 10주 버퍼 |
