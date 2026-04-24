---
title: 빠른 시작 (5분)
description: create-unholy-diver로 5분 안에 로컬 개발 서버를 기동합니다
---

## 요구사항

- Node.js 20 LTS 이상
- pnpm 8 이상 (`npm install -g pnpm`)

## 1. 프로젝트 생성

```bash
node packages/cli/src/index.mjs my-company --type company --name "우리 회사" --yes
cd my-company
```

> **팁**: 인터랙티브 모드는 옵션 없이 실행하세요 → `node packages/cli/src/index.mjs my-site`

## 2. 의존성 설치 및 개발 서버 기동

```bash
pnpm install
pnpm dev
```

브라우저에서 `http://localhost:4321` 을 엽니다.

## 3. 사이트 설정

`site.config.json`을 열어 내용을 수정합니다:

```json
{
  "site": {
    "name": "우리 회사",
    "tagline": "함께 성장하는 기업",
    "description": "최고의 서비스를 제공합니다"
  }
}
```

저장하면 HMR로 즉시 반영됩니다.

## 4. 섹션 활성화/비활성화

```json
{
  "sections": [
    { "id": "hero",     "enabled": true,  "variant": "centered" },
    { "id": "features", "enabled": true,  "variant": "grid" },
    { "id": "faq",      "enabled": true }
  ]
}
```

## 5. 배포

**Vercel**: 프로젝트를 import하면 `vercel.json`이 자동 감지됩니다.

**Netlify**: `netlify.toml`이 포함되어 있어 드래그-앤-드롭 배포가 가능합니다.

```bash
# 빌드 결과 확인
pnpm build
pnpm preview
```
