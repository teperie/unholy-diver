---
title: FAQ 블록
description: 자주 묻는 질문을 아코디언 또는 목록으로 표시합니다
---

## 섹션 ID

`faq`

## Variant

| Variant | 설명 |
|---------|------|
| `accordion` (기본) | HTML `<details>` 기반 아코디언 |
| `list` | Q/A 형식의 펼쳐진 목록 |

## 설정 예시

```json
{
  "sections": [
    { "id": "faq", "enabled": true, "variant": "accordion" }
  ],
  "content": {
    "faq": {
      "title": "자주 묻는 질문",
      "subtitle": "궁금한 점을 모았습니다",
      "items": [
        {
          "question": "서비스 이용 방법은 어떻게 되나요?",
          "answer": "홈페이지 상단의 문의하기 버튼을 통해 신청하실 수 있습니다."
        }
      ]
    }
  }
}
```

## Props

| 필드 | 타입 | 필수 | 설명 |
|------|------|------|------|
| `title` | `string` | | 섹션 제목 |
| `items` | `FAQItem[]` | ✅ | 질문/답변 배열 |

### FAQItem

| 필드 | 타입 | 설명 |
|------|------|------|
| `question` | `string` | 질문 |
| `answer` | `string` | 답변 |
