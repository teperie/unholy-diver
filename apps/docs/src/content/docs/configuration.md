---
title: site.config.json 레퍼런스
description: site.config.json의 모든 설정 옵션을 설명합니다
---

`site.config.json`은 프로젝트 루트에 위치하는 단일 설정 파일입니다. IDE에서 `$schema` 필드를 통해 자동완성이 제공됩니다.

## 최상위 필드

| 필드 | 타입 | 설명 |
|------|------|------|
| `frameworkVersion` | `string` | 사용 중인 프레임워크 버전 (semver range) |
| `type` | `"company" \| "institution"` | 템플릿 유형 |
| `site` | `SiteInfo` | 기본 사이트 정보 |
| `theme` | `ThemeConfig` | 테마 설정 |
| `header` | `HeaderConfig` | 헤더 설정 |
| `footer` | `FooterConfig` | 푸터 설정 |
| `sections` | `SectionConfig[]` | 섹션 구성 |
| `content` | `object` | 각 섹션의 콘텐츠 |
| `kr` | `KrConfig` | 한국 법적·SEO 설정 |

## site

```json
{
  "site": {
    "name": "우리 회사",
    "tagline": "함께 성장하는 기업",
    "description": "메타 description에 사용됩니다",
    "url": "https://example.com",
    "language": "ko-KR"
  }
}
```

## theme

```json
{
  "theme": {
    "preset": "default",
    "primaryColor": "#2563eb",
    "fontFamily": "Pretendard"
  }
}
```

`preset` 값: `"default"` | `"warm"` | `"dark"`

## sections

```json
{
  "sections": [
    { "id": "hero",     "enabled": true,  "variant": "centered" },
    { "id": "features", "enabled": true,  "variant": "grid" },
    { "id": "cta",      "enabled": true },
    { "id": "contact",  "enabled": true,  "variant": "form" },
    { "id": "faq",      "enabled": false }
  ]
}
```

`enabled: false`로 설정하면 해당 섹션이 렌더링에서 제외됩니다.

## kr

```json
{
  "kr": {
    "businessNumber": "123-45-67890",
    "onlineBusinessNumber": "제2025-서울강남-00001호",
    "naverSiteVerification": "YOUR_NAVER_KEY",
    "kakaoSDK": "YOUR_KAKAO_APP_KEY"
  }
}
```
