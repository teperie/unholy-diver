---
title: Features 블록
description: 서비스·기능을 카드, 목록, 교차 레이아웃으로 소개합니다
---

## 섹션 ID

`features`

## Variant

| Variant | 설명 |
|---------|------|
| `grid` (기본) | 카드 형태의 그리드 레이아웃 |
| `list` | 번호/아이콘 + 텍스트 목록 |
| `alternating` | 이미지와 텍스트가 좌우 교차 |

## 설정 예시

```json
{
  "sections": [
    { "id": "features", "enabled": true, "variant": "grid" }
  ],
  "content": {
    "features": {
      "title": "우리의 서비스",
      "subtitle": "다양한 전문 서비스를 제공합니다",
      "columns": 3,
      "items": [
        { "icon": "🚀", "title": "빠른 개발", "description": "최신 기술로 빠르고 안정적인 서비스를 구축합니다." }
      ]
    }
  }
}
```

## Props

| 필드 | 타입 | 필수 | 설명 |
|------|------|------|------|
| `title` | `string` | | 섹션 제목 |
| `subtitle` | `string` | | 섹션 부제목 |
| `items` | `Feature[]` | ✅ | 항목 배열 |
| `variant` | `string` | | `grid` \| `list` \| `alternating` |
| `columns` | `2 \| 3 \| 4` | | 그리드 열 수 (기본 3) |

### Feature 항목

| 필드 | 타입 | 설명 |
|------|------|------|
| `icon` | `string` | 이모지 또는 짧은 텍스트 |
| `title` | `string` | 항목 제목 |
| `description` | `string` | 항목 설명 |
