---
title: Hero 블록
description: 페이지 상단의 메인 히어로 섹션
---

## 섹션 ID

`hero`

## Variant

| Variant | 설명 |
|---------|------|
| `centered` (기본) | 텍스트와 버튼이 중앙 정렬 |
| `split` | 텍스트와 이미지가 좌우 분할 |
| `banner` | 배경색이 있는 배너 스타일 |

## 설정 예시

```json
{
  "sections": [
    { "id": "hero", "enabled": true, "variant": "split" }
  ],
  "content": {
    "hero": {
      "title": "함께 성장하는 기업",
      "subtitle": "고객과 함께 더 나은 내일을 만들어갑니다",
      "ctaText": "서비스 보기",
      "ctaHref": "#features",
      "secondaryCtaText": "더 알아보기",
      "secondaryCtaHref": "#about",
      "image": {
        "src": "/hero.jpg",
        "alt": "Hero 이미지"
      }
    }
  }
}
```

## Props

| 필드 | 타입 | 필수 | 설명 |
|------|------|------|------|
| `title` | `string` | ✅ | 메인 제목 |
| `subtitle` | `string` | | 부제목 |
| `ctaText` | `string` | | CTA 버튼 텍스트 |
| `ctaHref` | `string` | | CTA 버튼 링크 |
| `secondaryCtaText` | `string` | | 보조 버튼 텍스트 |
| `secondaryCtaHref` | `string` | | 보조 버튼 링크 |
| `image.src` | `string` | | 이미지 경로 (`split` variant용) |
| `image.alt` | `string` | | 이미지 alt 텍스트 |
