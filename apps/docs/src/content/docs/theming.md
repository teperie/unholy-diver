---
title: 테마 커스텀
description: CSS 변수와 Tailwind로 디자인을 자유롭게 변경합니다
---

## 프리셋 테마

`site.config.json`의 `theme.preset`으로 빠르게 전환할 수 있습니다:

| 프리셋 | 설명 |
|--------|------|
| `default` | 파란색 계열 기본 테마 |
| `warm` | 오렌지/앰버 웜 테마 |
| `dark` | 다크 모드 테마 |

## CSS 변수로 커스텀

`src/styles/global.css`의 `:root`에서 CSS 변수를 직접 수정합니다:

```css
:root {
  --primary: 221.2 83.2% 53.3%;          /* 주요 색상 (HSL) */
  --primary-foreground: 210 40% 98%;
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
}
```

## primaryColor 적용

`site.config.json`의 `theme.primaryColor`를 HEX로 설정하면 빌드 시 CSS 변수가 자동 변환됩니다.

```json
{
  "theme": {
    "primaryColor": "#16a34a"
  }
}
```

## 폰트 변경

Pretendard 대신 다른 폰트를 사용하려면 `global.css`의 `@import`와 `tailwind.config.mjs`의 `fontFamily`를 함께 수정합니다.
