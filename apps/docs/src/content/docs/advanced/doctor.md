---
title: unholy-doctor
description: 설정 오류와 오버라이드 문제를 빌드 전에 감지합니다
---

## 개요

`unholy-doctor`는 프로젝트의 설정과 오버라이드 파일을 검사하여 잠재적 문제를 조기에 알려줍니다.

## 실행 방법

```bash
# 모노레포 루트에서
pnpm doctor

# 특정 경로 지정
node packages/cli/src/doctor.mjs --cwd templates/company
```

## 검사 항목

### 1. site.config.json 유효성

- JSON 파싱 오류 감지
- `sections[]`의 필수 content 필드 누락 경고

### 2. 블록 호환성

```
✖  [contact] incompatible with template type "community"
ℹ    Compatible with: company, institution
```

### 3. @override-contract 주석

`src/blocks/` 내의 커스텀 블록 파일에 `@override-contract` 주석이 없으면 경고합니다.

## 종료 코드

| 코드 | 의미 |
|------|------|
| `0` | 이상 없음 |
| `1` | 하나 이상의 문제 발견 |

## CI 통합

`.github/workflows/ci.yml`에 이미 포함되어 있습니다:

```yaml
- name: Doctor check
  run: pnpm doctor
```
