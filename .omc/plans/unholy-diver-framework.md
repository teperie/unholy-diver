> **⚠ DEPRECATED**: 이 문서는 `FINAL-PRD.md`로 대체되었습니다. 참조 금지.

# Unholy Diver - 홈페이지 제작 프레임워크 계획서 (PRD)

**생성일:** 2026-04-24
**모드:** Non-interactive RALPLAN-DR
**작업 유형:** Build from Scratch
**복잡도:** HIGH

---

## 1. Context (배경)

일반인도 쉽게 사용할 수 있는 홈페이지 제작 프레임워크를 빈 저장소(`unholy-diver`)에서 새로 구축한다. 지원 사이트 타입은 4종(홈쇼핑, 기관 소개, 회사 홈페이지, 커뮤니티)이며 확장 가능한 구조여야 한다. 일반인은 `site.config.json` 편집만으로 사이트를 완성할 수 있고, 개발자는 Astro/React 레이어까지 내려가 자유롭게 커스텀할 수 있어야 한다.

---

## 2. RALPLAN-DR 요약

### 2.1 Principles (설계 원칙, 5개)

1. **Progressive Disclosure (점진적 공개)**: 일반인은 JSON 한 파일만 보고, 개발자는 컴포넌트/레이아웃까지 내려갈 수 있다. 초심자에게 복잡성을 강요하지 않는다.
2. **Convention over Configuration (관례 우선)**: 모든 템플릿은 합리적 기본값을 가지며, 설정을 생략해도 동작한다. 설정은 "재정의"일 뿐이다.
3. **Static-First, Islands for Interaction (정적 우선, 섬으로만 동적)**: 정적 HTML을 기본으로 하고 장바구니/댓글 등 동적 영역만 React 아일랜드로 탑재한다. 속도와 SEO를 양보하지 않는다.
4. **Content as Data (콘텐츠는 데이터)**: 사이트 콘텐츠는 `site.config.*` + 콘텐츠 컬렉션(Markdown)으로 선언하며, JSX에 문자열을 하드코딩하지 않는다.
5. **Deployable Anywhere (어디서든 배포)**: 빌드 결과는 정적 파일이어야 한다. Vercel/Netlify/Cloudflare Pages/GitHub Pages/S3 모두 지원한다.

### 2.2 Decision Drivers (상위 3개 의사결정 기준)

1. **일반인 접근성 (Non-developer usability)** - 가장 높은 우선순위. 코딩 없이, 또는 JSON 한 파일 편집만으로 사이트 런칭 가능해야 함.
2. **4종 타입 커버리지 (Type coverage)** - 홈쇼핑(상품/장바구니), 기관(정보/공지), 회사(소개/채용), 커뮤니티(게시판) 네 가지를 모두 실용적 수준으로 지원해야 함.
3. **SEO + 성능** - 기관/회사/홈쇼핑 모두 검색 유입이 필수. Lighthouse 90+, TTFB < 200ms 목표.

### 2.3 Viable Options (후보안, 최소 2개)

#### 옵션 A: Astro + React 아일랜드 + Tailwind + shadcn/ui (채택)

**Pros:**
- 정적 HTML 기본, SEO/성능 최상 (Lighthouse 95+ 기본)
- 섬 아키텍처로 동적 기능(장바구니/댓글)만 React 주입 가능 -> 4종 타입 모두 커버
- Content Collections 기본 탑재 -> 일반인이 Markdown/JSON으로 콘텐츠 관리 용이
- Tailwind + shadcn/ui -> 디자인 토큰 기반 테마 커스텀이 선언적
- 정적 출력이므로 Vercel/Netlify/GitHub Pages 모두 배포 가능
- MDX로 "코드 없는 페이지 작성" 가능

**Cons:**
- 홈쇼핑의 결제/주문 같은 풀스택 기능은 외부 서비스(Stripe, Snipcart, Shopify Buy Button) 연동 필요
- 커뮤니티의 실시간 게시판은 외부 BaaS(Supabase, Firebase) 또는 Giscus/Disqus 연동 필요
- 두 가지 멘탈 모델(Astro 컴포넌트 + React 아일랜드)이 공존 -> 개발자 학습 필요 (일반인은 JSON만 보므로 영향 없음)

#### 옵션 B: Next.js (App Router) + Tailwind + shadcn/ui

**Pros:**
- 풀스택 기본 -> 커뮤니티 게시판/홈쇼핑 주문 API를 자체 구현 가능
- 생태계 최대, Vercel 배포 원클릭
- 단일 멘탈 모델(React만)

**Cons:**
- 정적 소개 사이트에는 오버엔지니어링 (번들 크기 큼)
- `output: "export"` 정적 출력 시 서버 컴포넌트의 많은 기능 제약
- 일반인 접근성에서 Astro Content Collections보다 불리 (Markdown 파이프라인 직접 구성 필요)
- SEO는 우수하나 초기 JS 페이로드가 Astro보다 큼

#### 결정 근거 (왜 옵션 A인가)

Decision Driver #1(일반인 접근성)과 #3(SEO+성능)에서 옵션 A가 명확히 우위. Driver #2(4종 커버)에서 옵션 A의 유일한 약점인 "풀스택 기능"은 홈쇼핑의 경우 Snipcart/Shopify Buy Button 어댑터, 커뮤니티의 경우 Giscus/Supabase 어댑터로 플러그인화하면 일반인 입장에서는 오히려 "결제사 키만 넣으면 동작"하는 형태가 되어 접근성이 더 높아진다. 따라서 옵션 A 채택.

---

## 3. 기술 스택

| 레이어 | 선택 | 이유 |
|---|---|---|
| 메타 프레임워크 | **Astro 4.x** | 정적 우선, 아일랜드 아키텍처, Content Collections |
| UI 런타임(아일랜드) | **React 18** | shadcn/ui, 동적 컴포넌트 생태계 |
| 스타일링 | **Tailwind CSS 3.x** | 디자인 토큰, 유틸리티 우선 |
| 컴포넌트 라이브러리 | **shadcn/ui** (React) | 복붙 가능, 커스텀 자유 |
| 아이콘 | **lucide-react**, **@iconify/astro** | 통일된 아이콘 |
| 폼/검증 | **react-hook-form + zod** | 커뮤니티/문의 폼 |
| 상태(아일랜드) | **nanostores** | Astro 공식 추천, 경량 |
| 콘텐츠 | **Astro Content Collections** (MD/MDX/JSON) | 타입 안전 콘텐츠 |
| i18n | **astro-i18n** (선택) | 다국어 확장 |
| 검색 | **Pagefind** | 빌드 타임 정적 검색 인덱스 |
| 테스트 | **Vitest + Playwright** | 단위 + E2E |
| 린트/포맷 | **ESLint + Prettier + astro-eslint-plugin** | 일관성 |
| 패키지 매니저 | **pnpm** | 워크스페이스, 속도 |
| CLI 프레임워크 | **commander + prompts + degit** | 템플릿 스캐폴딩 |
| 배포 어댑터 | Vercel / Netlify / Cloudflare Pages / Static | `astro.config.mjs`에서 선택 |

### 선택적 외부 어댑터 (플러그인)
- **홈쇼핑 결제**: Snipcart, Shopify Buy Button, Stripe Checkout Link
- **커뮤니티 댓글/게시판**: Giscus(GitHub Discussions), Disqus, Supabase(선택)
- **폼 수신**: Formspree, Netlify Forms, Resend

---

## 4. 프레임워크 아키텍처

### 4.1 모노레포 구조 (pnpm workspaces)

```
unholy-diver/
├── packages/
│   ├── create-unholy-diver/     # CLI 스캐폴더 (npx unholy-diver)
│   ├── core/                    # 공통 Astro 컴포넌트, 레이아웃, 훅
│   ├── theme/                   # 디자인 토큰, Tailwind 프리셋
│   ├── blocks/                  # 섹션 블록(Hero, Features, Pricing, ProductGrid, BoardList...)
│   └── adapters/                # 외부 어댑터 (snipcart, giscus, formspree 등)
├── templates/
│   ├── homeshopping/            # 홈쇼핑 템플릿
│   ├── institution/             # 기관 소개 템플릿
│   ├── company/                 # 회사 홈페이지 템플릿
│   └── community/               # 커뮤니티 템플릿
├── apps/
│   └── docs/                    # 프레임워크 공식 문서 사이트 (Astro + Starlight)
├── examples/
│   └── playground/              # 통합 플레이그라운드
├── .omc/
├── pnpm-workspace.yaml
├── package.json
├── tsconfig.base.json
└── README.md
```

### 4.2 아키텍처 다이어그램 (개념)

```
사용자 명령:  npx unholy-diver my-site --type company
      │
      ▼
CLI (create-unholy-diver)
  1) templates/company 복사 (degit)
  2) site.config.json 초기화(대화형 또는 플래그)
  3) 의존성 설치
      │
      ▼
생성된 프로젝트 (my-site/)
  ├─ site.config.json      ← 일반인 수정 지점 (90%)
  ├─ content/              ← Markdown/MDX 콘텐츠 (일반인 수정)
  ├─ public/               ← 이미지, 파비콘
  ├─ src/                  ← 개발자 수정 지점 (10%)
  │   ├─ pages/            (파일 기반 라우팅)
  │   ├─ layouts/          (@unholy-diver/core 재사용 + 오버라이드)
  │   └─ components/       (shadcn/ui 복붙 컴포넌트)
  ├─ astro.config.mjs      ← 통합/어댑터 설정
  └─ tailwind.config.mjs   ← @unholy-diver/theme 프리셋 import
      │
      ▼
빌드 결과 (dist/)  ──> Vercel / Netlify / GitHub Pages / S3
```

### 4.3 계층별 책임

| 계층 | 일반인 | 개발자 |
|---|---|---|
| **L1: site.config.json** | 수정(90% 사용 케이스) | 스키마 확장 |
| **L2: content/**.md | 수정(페이지 본문, 상품, 공지) | 스키마 정의 |
| **L3: blocks/** (섹션) | 조합만(JSON에서 순서 선택) | 새 블록 작성 |
| **L4: layouts/** | 건드리지 않음 | 오버라이드 |
| **L5: astro.config, tailwind.config** | 건드리지 않음 | 플러그인/어댑터 추가 |

---

## 5. 디렉토리 구조 (생성된 프로젝트 관점)

```
my-site/
├── site.config.json              # 일반인이 편집하는 핵심 파일
├── site.config.schema.json       # JSON Schema (IDE 자동완성)
├── content/
│   ├── config.ts                 # 콘텐츠 컬렉션 스키마
│   ├── pages/                    # 고정 페이지 (about.md, privacy.md)
│   ├── products/                 # (homeshopping) 상품 MD
│   ├── posts/                    # (community) 게시글 MD
│   ├── notices/                  # (institution) 공지 MD
│   └── news/                     # (company) 소식 MD
├── public/
│   ├── favicon.svg
│   ├── og-image.png
│   └── images/
├── src/
│   ├── pages/
│   │   ├── index.astro           # 홈
│   │   ├── [...slug].astro       # 동적 페이지
│   │   └── (타입별 라우트)
│   ├── layouts/
│   │   └── BaseLayout.astro      # @unholy-diver/core 래핑
│   ├── components/               # shadcn/ui 컴포넌트 (ui/ 하위)
│   └── styles/
│       └── globals.css
├── astro.config.mjs
├── tailwind.config.mjs
├── tsconfig.json
├── package.json
└── .env.example
```

---

## 6. 4가지 사이트 타입별 템플릿 설계

### 6.1 공통 섹션 블록 (모든 템플릿 사용)
- `Header`, `Footer`, `Hero`, `CTA`, `FAQ`, `ContactForm`, `Newsletter`, `Testimonials`, `LogoCloud`, `SEOHead`

### 6.2 Homeshopping (홈쇼핑)

**페이지 구조:**
- `/` 홈 (Hero, 베스트 상품, 카테고리, 프로모션)
- `/products` 상품 목록 (필터/정렬)
- `/products/[slug]` 상품 상세
- `/categories/[slug]` 카테고리
- `/cart` 장바구니 (React 아일랜드)
- `/checkout` 결제 (Snipcart/Stripe 리디렉션)
- `/about`, `/contact`, `/policy`

**전용 블록:** `ProductGrid`, `ProductCard`, `ProductGallery`, `PriceBadge`, `AddToCartButton`(React), `CartDrawer`(React), `CategoryMenu`, `PromoBanner`

**콘텐츠 스키마 (content/products/*.md):**
```yaml
---
title: "무선 이어폰 X1"
price: 89000
compareAtPrice: 120000
currency: KRW
sku: "EAR-X1"
images: ["/images/products/x1-1.jpg"]
category: "electronics"
stock: 42
featured: true
---
상품 설명(Markdown)
```

**기본 어댑터:** Snipcart (키만 넣으면 동작)

### 6.3 Institution (기관 소개)

**페이지 구조:**
- `/` 홈 (Hero, 인사말, 주요 사업, 최신 공지)
- `/about` 기관 소개, 연혁, 조직도
- `/business` 주요 사업
- `/notices` 공지사항 목록
- `/notices/[slug]` 공지 상세
- `/resources` 자료실 (PDF 다운로드)
- `/contact` 오시는 길 (지도 임베드)

**전용 블록:** `NoticeList`, `OrganizationChart`, `TimelineHistory`, `LeadershipGrid`, `MapEmbed`, `DocumentDownload`

**콘텐츠 스키마 (content/notices/*.md):**
```yaml
---
title: "2026년 하반기 사업 공고"
date: 2026-04-20
category: "announcement"
attachments: ["/docs/2026-h2.pdf"]
pinned: true
---
```

### 6.4 Company (회사 홈페이지)

**페이지 구조:**
- `/` 홈 (Hero, 서비스/제품 요약, 고객사, 뉴스)
- `/services` 또는 `/products` 서비스/제품
- `/about` 회사 소개, 비전
- `/team` 팀 소개
- `/careers` 채용 공고
- `/news` 보도자료/블로그
- `/contact` 문의 폼

**전용 블록:** `ServiceGrid`, `FeatureComparison`, `TeamGrid`, `JobList`, `PressRelease`, `CaseStudyCard`, `Pricing`

**콘텐츠 스키마 (content/news/*.md, content/careers/*.md):**
```yaml
---
title: "시리즈 A 투자 유치"
date: 2026-03-15
type: "press"
---
```

### 6.5 Community (커뮤니티)

**페이지 구조:**
- `/` 홈 (최근 글, 인기 글, 카테고리)
- `/board` 게시판 목록 (필터/검색)
- `/board/[slug]` 게시글 상세 (댓글: Giscus 기본)
- `/board/tag/[tag]` 태그별
- `/write` 글쓰기 (선택, Supabase 어댑터 사용 시)
- `/members` 멤버 (선택)
- `/about`

**전용 블록:** `BoardList`, `PostCard`, `TagCloud`, `CommentsEmbed`(React), `SearchBar`(Pagefind), `AuthorCard`

**콘텐츠 스키마 (content/posts/*.md):**
```yaml
---
title: "첫 번째 글"
date: 2026-04-24
author: "관리자"
tags: ["공지", "소개"]
category: "notice"
---
```

**기본 어댑터:** Giscus (GitHub Discussions 연동, 키만 넣으면 동작) / 고급: Supabase

---

## 7. 설정 파일 구조 (`site.config.json`)

모든 템플릿이 공유하는 단일 진실 공급원(Single Source of Truth). `site.config.schema.json` 제공으로 VSCode 자동완성 지원.

```json
{
  "$schema": "./site.config.schema.json",
  "site": {
    "name": "우리 회사",
    "tagline": "더 나은 내일을 만듭니다",
    "description": "SEO 메타 설명",
    "url": "https://example.com",
    "locale": "ko",
    "logo": "/images/logo.svg",
    "favicon": "/favicon.svg",
    "ogImage": "/og-image.png"
  },
  "type": "company",
  "theme": {
    "preset": "ocean",
    "colors": {
      "primary": "#2563eb",
      "secondary": "#f59e0b",
      "accent": "#10b981",
      "background": "#ffffff",
      "foreground": "#0f172a"
    },
    "fonts": {
      "sans": "Pretendard",
      "serif": "Noto Serif KR",
      "mono": "JetBrains Mono"
    },
    "radius": "0.5rem",
    "darkMode": "class"
  },
  "layout": {
    "header": { "variant": "sticky", "showSearch": true, "cta": { "label": "문의하기", "href": "/contact" } },
    "footer": { "variant": "rich", "columns": 4 },
    "container": "1280px"
  },
  "nav": {
    "main": [
      { "label": "서비스", "href": "/services" },
      { "label": "회사소개", "href": "/about" },
      { "label": "채용", "href": "/careers" }
    ],
    "footer": [
      { "heading": "회사", "links": [{ "label": "소개", "href": "/about" }] }
    ]
  },
  "home": {
    "sections": [
      { "block": "Hero", "props": { "title": "...", "cta": "...", "image": "/images/hero.jpg" } },
      { "block": "Features", "props": { "items": [{ "title": "...", "description": "..." }] } },
      { "block": "Testimonials", "props": { "source": "content:testimonials" } },
      { "block": "CTA", "props": { "title": "시작해보세요" } }
    ]
  },
  "contact": {
    "email": "hello@example.com",
    "phone": "02-0000-0000",
    "address": "서울특별시 ...",
    "map": { "provider": "naver", "lat": 37.5665, "lng": 126.978 },
    "social": { "instagram": "@example", "youtube": "..." }
  },
  "integrations": {
    "analytics": { "provider": "plausible", "domain": "example.com" },
    "commerce": { "provider": "snipcart", "apiKey": "ENV:SNIPCART_KEY" },
    "comments": { "provider": "giscus", "repo": "owner/repo", "category": "Announcements" },
    "forms": { "provider": "formspree", "endpoint": "ENV:FORMSPREE_ENDPOINT" },
    "search": { "provider": "pagefind" }
  },
  "seo": {
    "defaultTitleTemplate": "%s | 우리 회사",
    "twitter": "@example",
    "robots": "index,follow"
  }
}
```

**핵심 설계:**
- `type`으로 템플릿별 기본 섹션 자동 배치
- `home.sections`에서 블록 순서/props로 홈 구성 가능 (코드 수정 없이)
- `ENV:KEY_NAME` 문법으로 비밀값은 환경변수 참조
- JSON Schema(`site.config.schema.json`)로 IDE 자동완성/검증

---

## 8. 커스텀 시스템 설계

### 8.1 테마 커스텀 (일반인 수준)
`site.config.json`의 `theme.preset`만 변경:
- 내장 프리셋: `ocean`, `forest`, `sunset`, `monochrome`, `corporate`, `playful`
- 또는 `theme.colors`에 직접 색상 입력

빌드 타임에 Tailwind CSS 변수로 변환:
```css
:root {
  --color-primary: #2563eb;
  --color-secondary: #f59e0b;
  --radius: 0.5rem;
}
```

### 8.2 레이아웃 커스텀 (준 개발자)
`site.config.json`의 `home.sections` 배열로 블록 순서/표시 제어:
```json
{ "home": { "sections": [
  { "block": "Hero" },
  { "block": "ProductGrid", "props": { "limit": 8 } },
  { "block": "Testimonials" }
]}}
```

### 8.3 컴포넌트 오버라이드 (개발자)
`@unholy-diver/core`에서 제공하는 컴포넌트는 동일 경로로 `src/components/` 또는 `src/layouts/`에 파일을 두면 자동 우선 사용 (Astro `vite.resolve.alias` + 우선순위 리졸버).

### 8.4 새 블록 추가 (개발자)
```astro
---
// src/blocks/MyBlock.astro
const { title } = Astro.props;
---
<section class="..."><h2>{title}</h2></section>
```
`blocks.registry.ts`에 등록하면 `site.config.json`에서 `"block": "MyBlock"` 사용 가능.

### 8.5 폰트 커스텀
`theme.fonts.sans` 값만 변경하면 Google Fonts 자동 로드. 로컬 폰트는 `public/fonts/`에 두고 `theme.fonts.custom` 경로 지정.

---

## 9. CLI 도구 설계

### 9.1 호출 방식
```bash
# 대화형
npx unholy-diver my-site

# 비대화형 (플래그 전달)
npx unholy-diver my-site --type company --theme ocean --pkg pnpm --git --install
```

### 9.2 옵션
- `--type <homeshopping|institution|company|community>`
- `--theme <preset>`
- `--pkg <npm|pnpm|yarn>`
- `--git` / `--no-git`
- `--install` / `--no-install`
- `--typescript` (기본 on)

### 9.3 동작 플로우
1. 템플릿 선택 (플래그 없으면 `prompts`로 질문)
2. `degit unholydiver/templates/<type>` 로 다운로드
3. `site.config.json` 초기값 주입 (사이트명, 타입, 테마)
4. `package.json` 이름/버전 재작성
5. git init, 초기 커밋
6. 의존성 설치
7. 다음 단계 안내 출력:
   ```
   cd my-site
   pnpm dev
   ```

---

## 10. 구현 단계 (Phase 1-4)

### Phase 1: 기반 구축 (Week 1-2)
**목표:** 모노레포 + 최소 1개 템플릿(`company`) 동작

**작업 (step 1):**
1. pnpm 워크스페이스, TypeScript/ESLint/Prettier 루트 설정
2. `packages/theme`: Tailwind 프리셋 + CSS 변수 시스템 + 6개 프리셋 색상
3. `packages/core`: `BaseLayout`, `Header`, `Footer`, `SEOHead`, `site.config` 로더 + Zod 검증
4. `packages/blocks`: 공통 블록 10종 (Hero, Features, CTA, FAQ, ContactForm, Newsletter, Testimonials, LogoCloud, Pricing, Stats)
5. `templates/company`: 기본 페이지 + `site.config.json` 샘플

**Acceptance Criteria:**
- [ ] `pnpm --filter templates/company dev` 실행 시 localhost에서 회사 홈페이지 렌더
- [ ] `site.config.json`의 `site.name`, `theme.preset` 변경이 즉시 반영
- [ ] Lighthouse 성능/SEO/접근성 모두 90+
- [ ] `pnpm build` 후 `dist/`가 정적 HTML로 출력

### Phase 2: 나머지 템플릿 + CLI (Week 3-4)
**목표:** 4종 템플릿 완성 + `npx unholy-diver` 동작

**작업 (step 2):**
1. `templates/institution`: 공지사항 컬렉션, 조직도, 자료실
2. `templates/homeshopping`: 상품 컬렉션, ProductGrid/Card, Snipcart 어댑터
3. `templates/community`: 게시글 컬렉션, BoardList, Giscus 어댑터, Pagefind 검색
4. `packages/create-unholy-diver`: commander + prompts + degit CLI
5. `packages/adapters`: snipcart, giscus, formspree, plausible 어댑터 구현

**Acceptance Criteria:**
- [ ] 4개 템플릿 모두 `pnpm dev`/`build` 성공
- [ ] `npx unholy-diver test-site --type <각 타입>` 로컬 실행 시 4종 모두 스캐폴딩 성공
- [ ] 각 어댑터의 ENV 키만 설정하면 외부 서비스 연동 확인
- [ ] JSON Schema 자동완성이 VSCode에서 동작

### Phase 3: 커스텀 시스템 + 문서 (Week 5-6)
**목표:** 개발자용 확장 API + 공식 문서 사이트

**작업 (step 3):**
1. 블록 레지스트리 시스템 (`blocks.registry.ts`) + 우선순위 리졸버
2. 컴포넌트 오버라이드 규약 문서화 및 테스트
3. `site.config.schema.json` 완성 + 런타임 Zod 검증
4. `apps/docs`: Starlight 기반 공식 문서 (시작하기, 템플릿별 가이드, API 레퍼런스, 튜토리얼 3개)
5. 접근성 감사 (axe-core 통합) + 다크 모드 전 템플릿 지원

**Acceptance Criteria:**
- [ ] 개발자가 새 블록을 추가하고 `site.config.json`에서 참조하는 튜토리얼이 동작
- [ ] 잘못된 `site.config.json`은 빌드 시 명확한 에러 메시지
- [ ] 문서 사이트 배포 및 모든 가이드 문서 완성
- [ ] axe-core 심각도 "serious" 이상 0건

### Phase 4: 테스트 + 배포 파이프라인 + v1.0 릴리즈 (Week 7-8)
**목표:** CI/CD, 배포 프리셋, npm 배포

**작업 (step 4):**
1. Vitest 단위 테스트 (config 로더, 어댑터, 블록)
2. Playwright E2E (4종 템플릿 핵심 플로우)
3. GitHub Actions: lint, test, build, preview 배포
4. 배포 프리셋: Vercel/Netlify/Cloudflare Pages/GitHub Pages 가이드 + 1클릭 버튼
5. npm 배포: `unholy-diver`, `@unholy-diver/core`, `@unholy-diver/theme`, `@unholy-diver/blocks`, `@unholy-diver/adapters`
6. Changesets로 릴리즈 관리
7. README, CONTRIBUTING, LICENSE(MIT), CHANGELOG

**Acceptance Criteria:**
- [ ] CI 그린 (lint/test/build 전부 통과)
- [ ] 4종 E2E 시나리오 통과 (홈 -> 상품/공지/서비스/게시글 상세 -> 액션)
- [ ] `npx unholy-diver@latest` 실제 npm에서 설치 및 동작
- [ ] 4종 템플릿이 Vercel/Netlify 한곳에 데모 배포되어 공개 URL 접근 가능
- [ ] v1.0.0 태그 + GitHub Release

---

## 11. Guardrails (가드레일)

### Must Have (반드시)
- 모든 템플릿은 `site.config.json` 만으로 실용 사이트 완성 가능해야 함
- 정적 빌드 결과(`dist/`)가 노드 서버 없이 정적 호스팅에서 동작해야 함
- 모든 페이지 한국어 기본 + 다국어 확장 포인트 존재
- 접근성 WCAG 2.1 AA 준수 (색 대비, 키보드 네비, aria-label)
- JSON Schema 기반 IDE 자동완성
- Lighthouse 성능/SEO/접근성 각 90+ (템플릿 기본 상태)

### Must NOT Have (금지)
- 기본 상태에서 런타임 서버 의존성 없음 (정적 우선 원칙 위배)
- 결제/인증 같은 민감 로직을 이 레포에 직접 구현 금지 -> 외부 어댑터(Snipcart/Stripe/Supabase)로 위임
- 컴포넌트에 하드코딩된 한국어/상품명/회사명 (모두 config/content로 외부화)
- 일반인에게 터미널/코드 학습을 강요하는 기능 배치 (CLI 이후는 전부 JSON/MD 편집으로 완결)
- 과도한 JS (기본 템플릿 초기 JS < 60KB gzip)

---

## 12. Success Criteria (성공 기준)

1. **일반인 테스트**: 비개발자가 README + 공식 문서의 "5분 가이드"만 보고 `site.config.json` + `content/` 편집으로 4종 중 하나의 사이트를 배포까지 완료 (실사용자 3명 베타 테스트)
2. **개발자 테스트**: 개발자가 새 블록을 추가하고 `site.config.json`에서 참조하는 과정을 30분 이내에 완료
3. **성능**: 4종 템플릿 모두 Lighthouse 성능/SEO/접근성 각 90+
4. **배포 용이성**: Vercel/Netlify/GitHub Pages 3곳 모두 1-클릭 배포 성공
5. **테스트 커버리지**: 핵심 패키지 단위 테스트 80%+, E2E 4종 시나리오 통과
6. **릴리즈**: npm에 `unholy-diver` v1.0.0 배포, 주간 다운로드 모니터링 준비

---

## 13. ADR (Architecture Decision Record)

### ADR-001: 메타 프레임워크로 Astro 채택

- **Decision**: Astro 4.x + React 아일랜드 아키텍처
- **Drivers**: 일반인 접근성, SEO+성능, 정적 배포 필수
- **Alternatives considered**:
  - Next.js: 풀스택 강점이나 정적 출력 제약과 JS 번들 크기로 탈락
  - Vite + React SPA: SEO 취약, 콘텐츠 컬렉션 부재
  - 순수 HTML/CSS/JS + 빌드 스크립트: 재사용/확장성 부족
- **Why chosen**: 정적 우선 + 섬 아키텍처로 "일반인은 JSON만, 개발자는 React까지" 요구를 자연스럽게 충족. Content Collections로 콘텐츠 데이터화 기본 제공.
- **Consequences**:
  - (+) 성능/SEO 우위, 정적 호스팅 어디든 배포
  - (+) React 생태계(shadcn/ui) 필요한 곳만 활용
  - (-) 홈쇼핑 결제/커뮤니티 실시간 기능은 외부 서비스 어댑터로 위임 (레포 범위 명확화)
- **Follow-ups**: Phase 2에서 Snipcart/Giscus 어댑터 구현 품질로 이 결정의 타당성을 검증한다.

### ADR-002: 설정은 JSON 단일 파일 + 콘텐츠는 Markdown 컬렉션

- **Decision**: `site.config.json` (구조적 설정) + `content/**/*.md` (본문/개체 데이터) 이원화
- **Drivers**: 일반인 접근성, 타입 안전성
- **Alternatives considered**:
  - `site.config.ts` (단일): 타입 안전하나 일반인에게 장벽
  - 모든 것을 CMS로(Sanity/Strapi): 운영 복잡도/비용 증가, "바로 시작" 원칙 위배
  - 모든 것을 Markdown frontmatter로: 구조적 설정엔 부적합
- **Why chosen**: JSON은 일반인도 읽고 쓸 수 있으며 JSON Schema로 IDE 자동완성/검증 가능. Markdown은 본문 편집에 최적. 두 레이어가 역할 분리되어 명확.
- **Consequences**:
  - (+) 초보자 친화 + 빌드 타임 타입 검증(Zod)
  - (+) Git으로 버전 관리, 풀리퀘스트 기반 콘텐츠 편집 가능
  - (-) 비개발자에게 JSON 편집은 여전히 장벽 -> Phase 5 이후 선택적 Admin UI(Decap CMS) 연동 검토
- **Follow-ups**: `site.config.schema.json` 완성도가 핵심. VSCode가 아닌 에디터 사용자 대응 방법 조사.

### ADR-003: 풀스택 기능은 외부 어댑터로 위임

- **Decision**: 결제/댓글/폼/분석을 자체 구현하지 않고 Snipcart/Giscus/Formspree/Plausible 어댑터 패턴으로 제공
- **Drivers**: 정적 우선 원칙, 유지보수 비용, 일반인 접근성
- **Alternatives considered**:
  - 자체 서버리스 함수로 구현: 유지보수 부담 + 정적 배포 원칙 약화
  - Supabase/Firebase 통합만 제공: 단일 종속, 선택지 제한
- **Why chosen**: 어댑터 패턴으로 여러 제공자를 대체 가능하게 만들고, 일반인은 "API 키만 입력"하면 동작. 레포 범위가 명확해 품질 관리 용이.
- **Consequences**:
  - (+) 레포 슬림화, 정적 배포 원칙 유지
  - (+) 사용자가 자신의 선호 서비스 선택 가능
  - (-) 외부 서비스 요금/한도가 사용자에게 전가됨 -> 문서에 명시
- **Follow-ups**: 무료 티어 조합(Giscus + Formspree 무료 + Plausible 자체 호스팅)을 기본 권장으로 문서화.

---

## 14. 리스크 및 완화

| 리스크 | 영향도 | 완화 |
|---|---|---|
| shadcn/ui(React)와 Astro 컴포넌트 혼용 시 DX 혼란 | 중 | 블록은 가능한 Astro로, React는 상호작용 영역만으로 규칙화 + 린트 규칙 |
| 일반인의 JSON 편집 실수 | 중 | JSON Schema + Zod 런타임 검증 + 에러 메시지 한국어화 |
| 외부 어댑터(Snipcart 등) 의존성 변경 | 중 | 어댑터 패키지로 격리 + 버전 고정 + 문서화 |
| 한국어 폰트(Pretendard) 라이선스/로딩 | 저 | CDN 기본 + self-hosted 옵션 제공 |
| 커뮤니티 템플릿 글쓰기 기능 범위 확장 욕구 | 중 | v1은 Giscus 기반 "읽기+댓글"에 집중, Supabase 어댑터는 Phase 5 별도 |

---

## 15. Out of Scope (이번 범위 외)

- 비주얼 페이지 빌더(드래그&드롭) UI - v2 검토
- 헤드리스 CMS 통합(Sanity, Strapi, Decap) - v2 검토
- 모바일 앱(React Native) 출력 - 범위 외
- 자체 결제/회원 백엔드 - 외부 어댑터 위임

---

**작성자:** Planner
**다음 단계:** 사용자 승인 후 `/oh-my-claudecode:start-work unholy-diver-framework` 로 Phase 1부터 실행
