# COS KOREA | Website Redesign

## Overview

COS KOREA의 2026 Spring/Summer 브랜드 경험을 재해석한 개인 웹사이트 리디자인 프로젝트입니다. COS의 절제된 디자인 언어를 바탕으로 넓은 여백, 정돈된 타이포그래피, 이미지 중심의 에디토리얼 구성을 하나의 긴 랜딩페이지로 구현했습니다.

React를 사용해 디자인과 프론트엔드를 구현했으며, COS의 공식 웹사이트가 아닌 개인 포트폴리오 작업입니다.

## Project Information

| Item | Details |
| --- | --- |
| Project Type | Personal Project |
| Role | Design & Front-end Development |
| Front-end | React, JavaScript, CSS |
| Build Tool | Vite |
| Code Quality | Oxlint |
| Deployment | [Vercel](https://cos-portfolio-pied.vercel.app/) |

## Key Sections

- **Hero & Header** — `MODERN FORM` 타이포그래피와 SS26 캠페인 이미지를 결합한 도입부
- **Season Message** — `Quiet Elegance`와 `Timeless Design`을 중심으로 시즌 방향을 소개하는 영역
- **Collection Introduction** — 세 개의 에디토리얼 이미지와 COS 워드마크로 구성한 컬렉션 인트로
- **New Arrivals** — 제품 이미지를 두 개의 연속 섹션으로 구성한 신상품 에디토리얼
- **Collection Edit** — 테일러링 이미지를 중심으로 구성한 컬렉션 비주얼
- **COS Stories** — Runway, Campaign, Lookbook 이미지를 다루는 스크롤 시퀀스
- **Design Philosophy** — 형태와 균형에 관한 디자인 메시지
- **Material & Craft** — 소재와 제작 디테일을 세 개의 이미지 카드로 소개하는 영역
- **Footer** — 뉴스레터와 브랜드 탐색 정보를 배치한 마무리 영역

개발 환경에서는 COS Stories의 확장 화면을 별도 미리보기 모드로 확인할 수 있으며, 기본 프로덕션 페이지에는 위 메인 섹션 순서가 적용됩니다.

## Features

현재 코드에 구현된 기능은 다음과 같습니다.

- 스크롤 위치에 따라 Hero 이미지와 타이포그래피가 함께 이동하는 도입 연출
- 화면 진입 진행률에 맞춰 이미지가 확대되는 Collection Edit
- Campaign 이미지를 확장하고 설명을 전환하는 sticky 기반 COS Stories 시퀀스
- 스크롤 진행률을 CSS 변수로 전달해 카드 변화를 구성한 Material & Craft
- 스크롤·리사이즈 이벤트를 `requestAnimationFrame`으로 조절하는 렌더링 처리
- Collection Edit와 COS Stories의 `prefers-reduced-motion` 대응
- 섹션별 의미를 제공하는 `aria-label`과 장식 이미지 대체 텍스트 처리

현재 Header 항목, 화살표, `DISCOVER` 및 `VIEW ALL` 요소는 시각적 구성 중심이며 실제 페이지 이동이나 상세 기능이 모두 연결된 상태는 아닙니다. 별도의 모바일 메뉴와 전체 반응형 레이아웃도 후속 구현 및 검수가 필요합니다.

## Tech Stack

- React 19
- React DOM 19
- JavaScript (ES Modules)
- CSS
- Vite 8
- Oxlint

별도의 애니메이션 라이브러리 없이 React Hook, 브라우저 스크롤·리사이즈 이벤트, `requestAnimationFrame`, CSS 변수를 사용해 현재 모션을 구현했습니다.

## Getting Started

```bash
npm install
npm run dev
```

프로덕션 빌드와 로컬 미리보기:

```bash
npm run build
npm run preview
```

코드 검사:

```bash
npm run lint
```

## Live Website

[https://cos-portfolio-pied.vercel.app/](https://cos-portfolio-pied.vercel.app/)

## Development Status

현재 프로덕션에는 데스크톱 중심의 전체 섹션 구성과 일부 스크롤 인터랙션이 반영되어 있습니다. 다음 작업으로 전체 데스크톱 섹션별 인터랙션 구현 및 검수, 레퍼런스와 실제 동작 비교, 반응형 최종 보정, 브라우저·기능 검증을 진행한 뒤 프로덕션 배포를 갱신할 예정입니다.
