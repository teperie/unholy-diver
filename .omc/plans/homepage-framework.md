> **⚠ DEPRECATED**: 이 문서는 `FINAL-PRD.md`로 대체되었습니다. 참조 금지.

# 홈페이지 제작 프레임워크 계획서

## RALPLAN-DR 요약

### Principles
1. **Zero-config first** - 기본값만으로 즉시 동작하는 사이트가 나와야 함
2. **Progressive disclosure** - 단순 편집 → JSON 설정 → 코드 커스텀 순으로 점진적 복잡도
3. **Type-safe configuration** - 잘못된 설정값에 대해 즉각적이고 친절한 오류 메시지
4. **Template isolation** - 각 사이트 타입은 독립적으로 동작, 불필요한 의존성 없음
5. **Deploy anywhere** - 빌드 결과는 어디서나 호스팅 가능한 정적 파일

### Decision Drivers
1. **일반인 접근성** - 코딩 없이 또는 최소 편집으로 완성된 사이트
2. **다양한 사이트 타입 커버** - 홈쇼핑(동적), 기관/회사(정적), 커뮤니티(반동적)
3. **SEO + 성능** - 기관/회사 사이트는 검색 노출이 핵심

### Viable Options

#### 옵션 A: Astro + React 하이브리드 (선택)
- **장점**: 정적 최적화 + 동적 아일랜드, SEO 최강, 배포 용이, 템플릿 분리 쉬움
- **단점**: Astro 학습 필요(내부 구조), 풀스택 기능 제한
- **결론**: 4가지 타입 모두 커버, 일반인에겐 추상화로 숨길 수 있음 → **채택**

#### 옵션 B: Next.js 통합 프레임워크
- **장점**: SSR 풀스택, 생태계 방대, Vercel 원클릭 배포
- **단점**: 단순 소개 사이트에 과도한 복잡도, 번들 크기 큼, 일반인 진입장벽
- **결론**: 홈쇼핑에 실제 결제 시스템 필요시 재고 가능, 현재 요구사항엔 과도

---

## 기술 스택

| 레이어 | 기술 | 이유 |
|--------|------|------|
| 프레임워크 | Astro 5.x | 정적 생성 최적, 아일랜드 아키텍처 |
| UI 라이브러리 | React 19 | 동적 컴포넌트 (장바구니, 댓글) |
| 스타일링 | Tailwind CSS 4.x | 유틸리티 클래스, 테마 커스텀 용이 |
| 컴포넌트 | shadcn/ui | 접근성 보장된 UI 기본 컴포넌트 |
| 타입 | TypeScript | 설정 파일 타입 안전성 |
| 패키지 관리 | pnpm workspaces | 모노레포 효율적 관리 |
| CLI | clack + picocolors | 친절한 인터랙티브 CLI |

---

## 디렉토리 구조

```
unholy-diver/
├── packages/
│   └── cli/                         # create-unholy-diver CLI
│       ├── src/
│       │   ├── index.ts             # CLI 진입점 (bin)
│       │   ├── prompts.ts           # 인터랙티브 설정 프롬프트
│       │   ├── scaffold.ts          # 템플릿 복사 로직
│       │   └── validate.ts          # 설정 검증
│       ├── package.json
│       └── tsconfig.json
├── templates/
│   ├── _shared/                     # 공통 컴포넌트/스타일
│   │   ├── components/
│   │   │   ├── Header.astro         # 헤더 (여러 variant)
│   │   │   ├── Footer.astro         # 푸터 (여러 variant)
│   │   │   ├── SEO.astro            # SEO 메타태그
│   │   │   ├── Navigation.astro     # 내비게이션
│   │   │   └── ui/                  # 버튼, 카드, 폼 등
│   │   ├── layouts/
│   │   │   ├── Base.astro           # 기본 레이아웃
│   │   │   └── Page.astro           # 페이지 래퍼
│   │   ├── styles/
│   │   │   ├── global.css
│   │   │   └── themes/
│   │   │       ├── default.css      # 기본 테마 (CSS 변수)
│   │   │       ├── dark.css
│   │   │       ├── warm.css
│   │   │       └── minimal.css
│   │   └── config/
│   │       ├── types.ts             # SiteConfig 타입 정의
│   │       └── defaults.ts          # 타입별 기본값
│   ├── company/                     # 회사 홈페이지 템플릿
│   │   ├── src/
│   │   │   ├── pages/
│   │   │   │   ├── index.astro      # 메인 페이지
│   │   │   │   └── about.astro      # 회사 소개
│   │   │   ├── components/
│   │   │   │   ├── HeroSection.astro
│   │   │   │   ├── ServicesSection.astro
│   │   │   │   ├── TeamSection.astro
│   │   │   │   └── ContactSection.astro
│   │   │   └── content/             # MDX 콘텐츠
│   │   ├── site.config.ts           # 사용자 편집 설정 파일
│   │   ├── astro.config.mjs
│   │   └── package.json
│   ├── institution/                 # 기관 소개 템플릿
│   ├── homeshopping/                # 홈쇼핑 템플릿
│   └── community/                   # 커뮤니티 템플릿
├── docs/                            # 문서
│   ├── getting-started.md
│   ├── configuration.md
│   └── customization.md
├── pnpm-workspace.yaml
└── package.json
```

---

## 설정 파일 구조 (site.config.ts)

```typescript
// site.config.ts - 일반인도 편집 가능한 핵심 설정
import { defineConfig } from './src/config/types'

export default defineConfig({
  // ===== 기본 정보 =====
  site: {
    name: "우리 회사",
    tagline: "함께 성장하는 기업",
    description: "최고의 서비스를 제공합니다",
    url: "https://example.com",
    language: "ko",
    logo: "./assets/logo.png",     // 없으면 텍스트 로고 자동 생성
    favicon: "./assets/favicon.ico",
  },

  // ===== 테마 (색상/폰트) =====
  theme: {
    preset: "default",             // "default" | "dark" | "warm" | "minimal"
    primaryColor: "#2563eb",       // 주 색상
    secondaryColor: "#64748b",     // 보조 색상
    fontFamily: "Noto Sans KR",    // 구글 폰트 자동 로드
    borderRadius: "md",            // "none" | "sm" | "md" | "lg"
  },

  // ===== 헤더/푸터 =====
  header: {
    type: "fixed",                 // "fixed" | "sticky" | "static"
    showCta: true,
    ctaText: "문의하기",
    ctaHref: "#contact",
    nav: [
      { label: "소개", href: "#about" },
      { label: "서비스", href: "#services" },
      { label: "팀", href: "#team" },
      { label: "연락처", href: "#contact" },
    ],
  },

  footer: {
    type: "detailed",              // "minimal" | "simple" | "detailed"
    companyInfo: "서울시 강남구 ...",
    copyright: "© 2025 우리 회사",
    socialLinks: {
      instagram: "https://instagram.com/...",
      kakao: "https://pf.kakao.com/...",
    },
  },

  // ===== 섹션 활성화/순서 =====
  sections: [
    { id: "hero",     enabled: true,  variant: "center" },
    { id: "about",    enabled: true,  variant: "split" },
    { id: "services", enabled: true,  variant: "grid" },
    { id: "team",     enabled: false },
    { id: "contact",  enabled: true,  variant: "form" },
  ],

  // ===== 콘텐츠 =====
  content: {
    hero: {
      title: "함께 성장하는 기업",
      subtitle: "고객과 함께 더 나은 내일을 만들어갑니다",
      image: "./assets/hero.jpg",   // 없으면 그라디언트 배경
      cta: { text: "서비스 보기", href: "#services" },
    },
    // ... (각 섹션별 콘텐츠)
  },
})
```

---

## 사이트 타입별 템플릿 설계

### 1. company (회사 홈페이지)
| 섹션 | 기본 variant | 설명 |
|------|-------------|------|
| hero | video/center | 임팩트 있는 첫인상 |
| about | split | 텍스트 + 이미지 분할 |
| services | grid/cards | 서비스 카드 그리드 |
| stats | counter | 실적 숫자 카운터 |
| team | grid | 팀원 프로필 그리드 |
| testimonials | carousel | 고객 후기 슬라이드 |
| contact | form+map | 문의 폼 + 지도 |

### 2. institution (기관 소개)
| 섹션 | 기본 variant | 설명 |
|------|-------------|------|
| hero | banner | 공신력 있는 배너 |
| mission | centered | 미션/비전/가치 |
| programs | list | 주요 사업/프로그램 |
| news | feed | 공지사항/뉴스 |
| organization | chart | 조직도 |
| contact | formal | 공식 주소/연락처 |

### 3. homeshopping (홈쇼핑/쇼핑몰)
| 섹션 | 기본 variant | 설명 |
|------|-------------|------|
| hero | banner-rotation | 프로모션 배너 슬라이더 |
| categories | tabs | 카테고리 탭 |
| featured | product-grid | 추천 상품 그리드 |
| flash-sale | countdown | 타임세일 카운트다운 |
| products | masonry | 전체 상품 목록 |
| cart | react-island | React 장바구니 컴포넌트 |

### 4. community (커뮤니티)
| 섹션 | 기본 variant | 설명 |
|------|-------------|------|
| hero | search | 검색 중심 히어로 |
| featured-posts | cards | 인기 게시글 |
| categories | pill-nav | 카테고리 네비게이션 |
| feed | infinite-list | 게시글 피드 |
| sidebar | widget | 인기글/최신글 위젯 |
| membership | cta | 가입 유도 CTA |

---

## 커스텀 시스템

### Level 1: 설정 파일 (비개발자)
- `site.config.ts` 수정으로 색상, 폰트, 콘텐츠 변경
- `sections[]` 배열에서 섹션 활성화/비활성화
- variant 변경으로 레이아웃 전환

### Level 2: 컴포넌트 오버라이드 (개발자)
```
my-site/
├── site.config.ts
├── overrides/               # 이 폴더의 파일이 템플릿 컴포넌트를 덮어씀
│   ├── HeroSection.astro    # 히어로 완전 교체
│   └── Footer.astro         # 푸터 완전 교체
└── src/
    └── components/          # 추가 커스텀 컴포넌트
```

### Level 3: 테마 확장 (CSS)
```css
/* src/styles/custom.css */
:root {
  --color-primary: #ff6b6b;
  --font-heading: "Pretendard Variable";
  --radius-card: 1.5rem;
}
```

---

## 구현 단계

### Phase 1: 기반 구조 (우선)
- [ ] pnpm 모노레포 초기화
- [ ] `_shared` 컴포넌트 라이브러리 구축 (Header, Footer, SEO)
- [ ] Tailwind CSS 4 + 테마 시스템 (CSS 변수)
- [ ] `SiteConfig` 타입 정의 및 `defineConfig` 헬퍼
- [ ] 기본값(defaults) 시스템

### Phase 2: 템플릿 구현
- [ ] company 템플릿 (7개 섹션)
- [ ] institution 템플릿 (6개 섹션)
- [ ] homeshopping 템플릿 (React 아일랜드 포함)
- [ ] community 템플릿

### Phase 3: CLI 도구
- [ ] `packages/cli` 초기화
- [ ] 인터랙티브 프롬프트 (이름, 타입, 테마, 언어)
- [ ] 템플릿 스캐폴딩 로직
- [ ] `npx create-unholy-diver` 배포

### Phase 4: 문서화 & 배포
- [ ] README + 빠른 시작 가이드
- [ ] 설정 옵션 레퍼런스
- [ ] Vercel/Netlify 배포 가이드
- [ ] 예시 사이트 4종
