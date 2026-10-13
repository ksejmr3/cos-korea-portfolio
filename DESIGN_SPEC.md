# COS Korea 2026 S/S Landing Page 디자인 명세

## 원본 프레임 및 기준

| 항목 | Figma 확인값 | 상태 |
|---|---|---|
| 메인 프레임 | `COS_KOREA_SS26_LANDING_DESKTOP`, node `397:6139`, 1920 × 10800px | MCP 메타데이터 확인 |
| COS STORIES 확장 | `COS STORIES_스크롤시`, node `410:8635`, 1920 × 1080px | MCP 메타데이터 확인 |
| 메인 섹션 크기 | 각 1920 × 1080px | 메타데이터/디자인 컨텍스트 확인 |
| 페이지 좌표 | 메인 프레임 내 섹션 시작 y좌표 기준 | 확인 |
| 반응형 규칙 | 확인 필요 | 이번 명세 범위 아님 |

메인 프레임의 Figma 문서 좌표는 x=120, y=216이며, 섹션별 x/y는 메인 프레임 안의 좌표로 기록한다.

## 데스크톱 10개 섹션

| 순서 | 섹션 및 노드 | 역할 | 위치 및 확인된 레이어/치수 |
|---|---|---|---|
| 1 | **HERO (Header 포함)** `397:6140` | 시즌 캠페인 첫 화면 및 상단 내비게이션 | 섹션 y=0, 1920×1080. `IMG_HERO_MAIN` x=1152,y=0,768×962; `IMG_HERO_SUB` x=200,y=613,480×467; `HEADER` x=77,y=20. 제목·내비게이션의 전체 세부 배치는 확인 필요 |
| 2 | **SEASON MESSAGE** `397:6155` | “Quiet Elegance”, “Timeless Design” 시즌 메시지 | y=1080. `WRAP_SEASON_MESSAGE` x=318,y=361,w=1284; Quiet 카드 1205px 폭, 텍스트 130px, 이미지 291×159; Timeless 카드 h=169, 이미지 291×159. 카드 내 개별 절대 좌표는 확인 필요 |
| 3 | **COLLECTION INTRO** `397:6165` | COS 컬렉션 소개 및 이미지 구성 | y=2160. 이미지 01 x=39,y=556,280×368; 이미지 02 x=664,y=156,592×768; 이미지 03 x=1601,y=155,280×368. COS 타이틀 x=650,y=115,300px; 보조 문구 x=1271,y=849,20px |
| 4 | **NEW ARRIVALS_1** `397:6171` | 첫 상품 신상품 그리드 및 에디토리얼 타이포그래피 | y=3240. 상품 카드 01–07 및 `WRAP_NEW_ARRIVALS_TITLE` 구조 확인. 대표 카드 07 이미지 x=1155,y=805,725×1015; 상품 06 이미지 x=784,y=805,352×481. 나머지 카드별 치수는 확인 필요 |
| 5 | **NEW ARRIVALS_2** `397:6271` | 이어지는 상품 그리드 및 전체 보기 버튼 | y=4320. 상품 카드 08–11, `WRAP_EDITORIAL_COPY`, `BTN_VIEW_ALL`. 확인된 이미지: 상품 08 x=40,y=354,352×481; 상품 09 x=412,y=883,352×481; 상품 10 x=784,y=883,352×481; 상품 11 x=1528,y=883,352×481; 버튼 x=1235,y=1012,195×48. 프레임 밖 좌표를 포함한 카드 일부는 원본 오버플로우 상태를 유지해야 하며 정확한 크롭은 시각 검수 필요 |
| 6 | **COLLECTION EDIT** `397:6206` | 컬렉션 에디토리얼 이미지와 캡션 | y=5400. `IMG_COLLECTION_EDIT` 1920×1080; `WRAP_COLLECTION_EDIT_INFO` x=159,y=457,1602×166; 캡션·번호·타이틀 하위 레이어 확인 |
| 7 | **COS STORIES** `397:6213` | Runway, Campaign, Lookbook 이야기 콘텐츠 | y=6480. 캠페인 이미지 x=690,y=160,540×800; 룩북 x=1381,y=263,385×594; 런웨이 x=154,y=263,385×594. 캠페인 제목 x=585,y=105,150px, SS26 x=793,y=881,150px. 좌우 제목은 y=238,50px; 시즌 표기는 y=827,70px |
| 8 | **DESIGN PHILOSOPHY** `397:6226` | 일상성·기능·디자인 철학 소개 | y=7560. 메인 이미지 x=201,y=139,575×830; 디테일 이미지 x=816,y=496,288×384; 타이틀 x=1144,y=632,70px; 설명 x=1144,y=836,w=461; 버튼 x=1144,y=921,195×48 |
| 9 | **MATERIAL & CRAFT** `397:6237` | 소재와 제작 디테일 소개 | y=8640. 타이틀 래퍼 x=0,y=235,1920×611; 세 카드 이미지 각 359×544: 카드 01 x=181,y=338; 02 x=780,y=132; 03 x=1381,y=263. 카드 텍스트 및 화살표 레이어 포함 |
| 10 | **FOOTER** `397:6250` | 뉴스레터, 소셜/탐색 링크, 매장 찾기 및 마무리 | y=9720. 타이틀 래퍼 x=45,y=76,1005×408; 뉴스레터 x=45,y=940,316×62; 소셜 라벨 x=781,y=940; 탐색 라벨 x=1210,y=940; 매장 찾기 x=1719,y=933. 상단 지역/시즌 라벨은 각각 x=45, x=1705, y=20 |

### 섹션 순서와 기본 구현 단위

위 표 순서대로 10개 섹션을 구현한다. 각 섹션의 주요 Figma 프레임/레이어 이름을 React 컴포넌트 및 내부 구조의 기준으로 삼는다. NEW ARRIVALS 두 프레임은 공통 상품 카드 구조를 재사용할 수 있으나 두 섹션의 별도 배치와 에디토리얼 구성을 보존한다.

## COS STORIES 확장 화면

- 프레임: `COS STORIES_스크롤시`, node `410:8635`, 1920×1080px.
- 화면은 독립 컴포넌트로 구성하고 현재 범위에서는 정적 UI로 구현한다.
- 확인된 레이어:
  - 전체 프레임 배경 이미지: 화면 전체에 깔리고, 응답상 이미지 높이 263.56%, y 오프셋 -42.87%로 표시됨
  - `WRAP_CAMPAIGN_TITLE`: 중앙 정렬, x 중앙, y=10, w=1920,h=609; Valky 250px의 CAMPAIGN / SS26
  - `WRAP_CAMPAIGN_CONTENT`: 중앙 x=960.5 기준, y=653,w=449; 한국어 설명 텍스트와 20px 간격
  - `BTN_DISCOVER_MORE`: w=195,h=48, 검정 배경, 둥근 버튼
  - 하단 COS 텍스트: 가운데 정렬, y=928, DM Sans Light 54px
- 버튼 동작, 진입/퇴장 전환, 스크롤 연동은 후속 인터랙션 단계로 둔다.

## 폰트

| Figma 폰트 표기 | 사용 확인 | 파일 확보 |
|---|---|---|
| Valky | 대형 영문 제목, 시즌 메시지, 카드 타이틀 등 | 확인 필요 |
| DM Sans | 보조 영문 텍스트와 확장 화면 COS 등 | 확인 필요 |
| Pretendard | 한국어 본문, 내비게이션, 버튼, 제품명 등 | 확인 필요 |

MCP 응답에서 폰트 family/weight 표기는 확인했지만 프로젝트 내 폰트 파일이나 사용 권한은 확인하지 않았다. 원본 파일 확보 전 임의 폰트 대체 금지.

## 이미지 및 SVG 에셋

Figma 디자인 컨텍스트가 다음 MCP 에셋 URL을 반환했다. 아래 파일명은 응답 내 식별자이며 로컬 파일명이 아니다. URL은 임시이며 만료될 수 있다. 이번 문서 작성에서는 다운로드하거나 프로젝트 파일에 저장하지 않았다.

### 메인 프레임

| 레이어/용도 | 형식 | Figma MCP 에셋 URL | 확보 상태 |
|---|---|---|---|
| `IMG_HERO_MAIN` | SVG | https://www.figma.com/api/mcp/asset/b6afe90e-171c-42f9-a081-6b1e4348f5d4.svg | MCP URL 확인, 로컬 미확보 |
| `IMG_HERO_SUB` | SVG | https://www.figma.com/api/mcp/asset/372701eb-7995-4bc3-af49-ffc10f6617a2.svg | MCP URL 확인, 로컬 미확보 |
| `IMG_QUIET_ELEGANCE` | SVG | https://www.figma.com/api/mcp/asset/3d3cf46b-3fdf-4d93-8a19-2afa351a51b9.svg | MCP URL 확인, 로컬 미확보 |
| `IMG_TIMELESS_DESIGN` | SVG | https://www.figma.com/api/mcp/asset/96f5130f-0460-4e14-a0f9-a0d80aae2269.svg | MCP URL 확인, 로컬 미확보 |
| `IMG_COLLECTION_01` | SVG | https://www.figma.com/api/mcp/asset/2d0eda00-ea69-45b5-9faf-8aacfe0652b6.svg | MCP URL 확인, 로컬 미확보 |
| `IMG_COLLECTION_02` | SVG | https://www.figma.com/api/mcp/asset/7582c8f3-d6c6-423c-ac08-608c9f4b2d4f.svg | MCP URL 확인, 로컬 미확보 |
| `IMG_COLLECTION_03` | SVG | https://www.figma.com/api/mcp/asset/f6ebf748-08c4-45f3-852d-92fe64eea299.svg | MCP URL 확인, 로컬 미확보 |
| `IMG_PRODUCT_01` | SVG | https://www.figma.com/api/mcp/asset/c64b9fbb-651c-4819-83d8-bbc0b5b11348.svg | MCP URL 확인, 로컬 미확보 |
| `IMG_PRODUCT_02` | SVG | https://www.figma.com/api/mcp/asset/c7d7bbfe-fa92-4b11-bb88-f59cd2a0b8d4.svg | MCP URL 확인, 로컬 미확보 |
| `IMG_PRODUCT_03` | SVG | https://www.figma.com/api/mcp/asset/2c051d0a-5cf1-43fa-b125-c805d647f4bd.svg | MCP URL 확인, 로컬 미확보 |
| `IMG_PRODUCT_04` | SVG | https://www.figma.com/api/mcp/asset/ecca7661-024a-4413-b930-e8fd273059c1.svg | MCP URL 확인, 로컬 미확보 |
| `IMG_PRODUCT_05` | SVG | https://www.figma.com/api/mcp/asset/41614bcf-eaab-4bf6-af79-7e263551da35.svg | MCP URL 확인, 로컬 미확보 |
| `IMG_PRODUCT_06` | SVG | https://www.figma.com/api/mcp/asset/645641c8-6f5d-4181-a821-930133907049.svg | MCP URL 확인, 로컬 미확보 |
| `IMG_PRODUCT_07` | SVG | https://www.figma.com/api/mcp/asset/591b35c9-1ab9-4e8a-b942-3c4db5fc637b.svg | MCP URL 확인, 로컬 미확보 |
| `IMG_PRODUCT_08` | SVG | https://www.figma.com/api/mcp/asset/dd5f5d9d-ec84-40e8-878c-4f73e23b9ac3.svg | MCP URL 확인, 로컬 미확보 |
| `IMG_PRODUCT_09` | SVG | https://www.figma.com/api/mcp/asset/d6243e11-9798-4953-a1a6-2d8bd91caf7e.svg | MCP URL 확인, 로컬 미확보 |
| `IMG_PRODUCT_10` | SVG | https://www.figma.com/api/mcp/asset/51490b90-1931-40f6-9607-d037b9479dfa.svg | MCP URL 확인, 로컬 미확보 |
| `IMG_PRODUCT_11` | SVG | https://www.figma.com/api/mcp/asset/83dd888e-eb29-4ce8-9540-96a7897e0fe3.svg | MCP URL 확인, 로컬 미확보 |
| `IMG_COLLECTION_EDIT` | SVG | https://www.figma.com/api/mcp/asset/7e0a4201-57bc-4813-aa2e-a3d3b01d80b7.svg | MCP URL 확인, 로컬 미확보 |
| `IMG_STORY_RUNWAY` | SVG | https://www.figma.com/api/mcp/asset/13b07cc5-b7e9-49a7-8b48-6910be20ca87.svg | MCP URL 확인, 로컬 미확보 |
| `IMG_STORY_CAMPAIGN` | SVG | https://www.figma.com/api/mcp/asset/bd92234a-2f31-4746-b3ff-583f650200f8.svg | MCP URL 확인, 로컬 미확보 |
| `IMG_STORY_LOOKBOOK` | SVG | https://www.figma.com/api/mcp/asset/cb240ec5-6a8d-41e3-86a4-fab1cae5b7e6.svg | MCP URL 확인, 로컬 미확보 |
| `IMG_DESIGN_MAIN` | PNG | https://www.figma.com/api/mcp/asset/f67d0bcc-f1eb-472c-99d1-84f4bdd8462b.png | MCP URL 확인, 로컬 미확보 |
| `IMG_DESIGN_DETAIL` | PNG | https://www.figma.com/api/mcp/asset/663239ad-436c-4af8-9315-d61a870a8f7a.png | MCP URL 확인, 로컬 미확보 |
| `IMG_CRAFT_01` | SVG | https://www.figma.com/api/mcp/asset/bc8cb90a-b1ef-464c-96d1-e8cab66c17f3.svg | MCP URL 확인, 로컬 미확보 |
| `IMG_CRAFT_02` | SVG | https://www.figma.com/api/mcp/asset/f0daea61-4a25-4751-80c6-0113688bac33.svg | MCP URL 확인, 로컬 미확보 |
| `IMG_CRAFT_03` | SVG | https://www.figma.com/api/mcp/asset/2b41899e-5fad-42e1-b959-b3ff50b99f65.svg | MCP URL 확인, 로컬 미확보 |
| `guidance:right-arrow` 공통 화살표 | SVG | https://www.figma.com/api/mcp/asset/944512b3-e1ab-4f05-89cc-d5e143f3c56c.svg | MCP URL 확인, 로컬 미확보 |

### COS STORIES 확장 프레임

| 레이어/용도 | 형식 | Figma MCP 에셋 URL | 확보 상태 |
|---|---|---|---|
| 전체 화면 배경 `imgCosStories` | PNG | https://www.figma.com/api/mcp/asset/cdf01f01-5e64-4d92-ba39-9ba14144a413.png | MCP URL 확인, 로컬 미확보 |
| `guidance:right-arrow` 버튼 화살표 | SVG | https://www.figma.com/api/mcp/asset/b41b15a0-b6ee-4a1d-9756-0d9eb0667307.svg | MCP URL 확인, 로컬 미확보 |

## 구현 및 검수 단계

1. Figma의 최신 원본 프레임과 각 하위 레이어의 수치·에셋을 확인한다.
2. 원본 이미지/SVG 및 폰트를 확보하고 프로젝트 내 배치 경로를 기록한다. 확보하지 못한 파일은 대체하지 않고 확인 필요로 남긴다.
3. 1920px 데스크톱 정적 레이아웃을 섹션 순서대로 구현한다.
4. 메인 전체 높이 10800px와 섹션 높이, 이미지 프레임, 타이포그래피, 여백을 Figma와 비교 검수한다.
5. COS STORIES 확장 화면을 별도 정적 UI로 구현하고 별도 비교 검수한다.
6. 인터랙션 및 모바일/반응형은 정적 화면 검수 후 별도 작업으로 진행한다.

## 확인 필요 항목

- 제품 카드 01–11의 모든 세부 위치/치수와 화면 경계에서의 오버플로우·크롭 검수.
- 메인 프레임의 모든 타이포그래피 세부 수치, 텍스트 줄바꿈 및 버튼 상태.
- 세 폰트의 실제 파일 확보 여부, 필요한 weight 및 사용 권한.
- MCP가 반환한 모든 임시 에셋 URL의 장기 보관용 로컬 원본 확보.
- 모바일/태블릿 레이아웃 및 모든 인터랙션 동작은 별도 후속 명세 대상.
