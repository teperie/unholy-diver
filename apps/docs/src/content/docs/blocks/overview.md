---
title: 블록 개요
description: Unholy Diver의 5가지 핵심 블록을 소개합니다
---

블록은 `sections[]` 배열에 추가하고 `content` 객체에 내용을 채우면 페이지에 자동 렌더링됩니다.

## 블록 목록

| 블록 | ID | 주요 variant |
|------|----|-------------|
| [Hero](/blocks/hero) | `hero` | `centered`, `split`, `banner` |
| [Features](/blocks/features) | `features` | `grid`, `list`, `alternating` |
| [CTA](/blocks/cta) | `cta` | `centered`, `split` |
| [ContactForm](/blocks/contact-form) | `contact` | `form`, `split` |
| [FAQ](/blocks/faq) | `faq` | `accordion`, `list` |

## 호환성 매트릭스

| 블록 | company | institution |
|------|---------|-------------|
| Hero | ✅ | ✅ |
| Features | ✅ | ✅ |
| CTA | ✅ | ✅ |
| ContactForm | ✅ | ✅ |
| FAQ | ✅ | ✅ |

## 블록 추가 방법

```json
{
  "sections": [
    { "id": "faq", "enabled": true, "variant": "accordion" }
  ],
  "content": {
    "faq": {
      "title": "자주 묻는 질문",
      "items": [
        { "question": "질문", "answer": "답변" }
      ]
    }
  }
}
```
