---
title: ContactForm 블록
description: 문의 양식과 연락처 정보를 함께 표시합니다
---

## 섹션 ID

`contact`

## Variant

| Variant | 설명 |
|---------|------|
| `form` (기본) | 폼만 표시 |
| `split` | 연락처 정보 + 폼 좌우 분할 |

## Formspree 연동

```json
{
  "content": {
    "contact": {
      "formspreeId": "YOUR_FORM_ID"
    }
  }
}
```

[Formspree](https://formspree.io)에서 무료 폼 ID를 발급받아 입력하면 이메일로 문의가 전달됩니다.

## 설정 예시

```json
{
  "content": {
    "contact": {
      "title": "문의하기",
      "subtitle": "궁금한 점이 있으시면 언제든지 연락해주세요",
      "formspreeId": "xabcdefg",
      "address": "서울시 강남구 테헤란로 123",
      "phone": "02-0000-0000",
      "email": "hello@example.com"
    }
  }
}
```

`address`, `phone`, `email`은 `split` variant에서만 표시됩니다.
