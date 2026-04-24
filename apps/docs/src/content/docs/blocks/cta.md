---
title: CTA 블록
description: 행동 유도(Call to Action) 섹션
---

## 섹션 ID

`cta`

## Variant

| Variant | 설명 |
|---------|------|
| `centered` (기본) | 배경색 있는 중앙 정렬 CTA |
| `split` | 텍스트와 버튼이 좌우 분할 (경계선 스타일) |

## 설정 예시

```json
{
  "content": {
    "cta": {
      "title": "지금 바로 시작하세요",
      "subtitle": "전문팀과 함께 비즈니스를 성장시키세요",
      "ctaText": "무료 상담 신청",
      "ctaHref": "#contact",
      "secondaryCtaText": "더 알아보기",
      "secondaryCtaHref": "#features",
      "background": "primary"
    }
  }
}
```

## Props

| 필드 | 타입 | 필수 | 설명 |
|------|------|------|------|
| `title` | `string` | ✅ | 제목 |
| `subtitle` | `string` | | 부제목 |
| `ctaText` | `string` | ✅ | 버튼 텍스트 |
| `ctaHref` | `string` | ✅ | 버튼 링크 |
| `secondaryCtaText` | `string` | | 보조 버튼 텍스트 |
| `background` | `string` | | `primary` \| `secondary` \| `muted` |
