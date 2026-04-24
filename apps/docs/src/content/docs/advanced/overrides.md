---
title: 블록 오버라이드
description: 기본 블록을 커스텀 컴포넌트로 교체하는 방법
---

## 개요

Unholy Diver의 기본 블록을 수정하지 않고, 템플릿 내에서 재정의할 수 있습니다.

## 오버라이드 방법

1. `src/blocks/` 디렉터리에 같은 이름의 `.astro` 파일을 생성합니다.
2. 파일 상단에 `// @override-contract: <ContractType>` 주석을 추가합니다.
3. 해당 계약 타입의 Props를 구현합니다.

```astro
---
// @override-contract: HeroBlockProps
import type { HeroBlockProps } from "@unholy-diver/core/contracts";

type Props = HeroBlockProps;
const { title, subtitle, ctaText, ctaHref, variant = "centered" } = Astro.props;
---

<section class="my-custom-hero">
  <h1>{title}</h1>
  {subtitle && <p>{subtitle}</p>}
</section>
```

## @override-contract 주석

주석이 누락되면 `unholy-doctor`가 경고를 출력합니다:

```
⚠  HeroBlock.astro is missing @override-contract annotation
ℹ    Add "// @override-contract: HeroBlockProps" in the frontmatter
```

## 계약 타입 목록

| 블록 | 계약 타입 |
|------|----------|
| Hero | `HeroBlockProps` |
| Features | `FeaturesBlockProps` |
| CTA | `CTABlockProps` |
| ContactForm | `ContactFormBlockProps` |
| FAQ | `FAQBlockProps` |
