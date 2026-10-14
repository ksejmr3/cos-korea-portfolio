# COS Korea 2026 S/S Landing Page 디자인 명세

## 원본 프레임 및 기준

| 항목 | Figma 확인값 | 상태 |
|---|---|---|
| Figma 메인 프레임 | `COS_KOREA_SS26_LANDING_DESKTOP`, node `648:2148`, 1920 × 11290px | 최신 MCP 메타데이터 확인 |
| 구현 페이지 높이 | COS STORIES sticky 구간을 포함해 1920 × 12910px | 브라우저 구현 기준; Figma 정적 프레임보다 1620px 증가 |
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
| 6 | **COLLECTION EDIT** `397:6206` | 컬렉션 에디토리얼 이미지와 캡션 | y=5890. `IMG_COLLECTION_EDIT` 1920×1080; `WRAP_COLLECTION_EDIT_INFO` x=159,y=457,1602×166; 캡션·번호·타이틀 하위 레이어 확인 |
| 7 | **COS STORIES** `397:6213` | Runway, Campaign, Lookbook 이야기 콘텐츠 | 정적 프레임 y=6970, 1920×1080. sticky 바깥 컨테이너 y=6970, 높이 2700; 고정 화면 1920×1080. 초기 이미지 x=690,y=160,540×800; 룩북 x=1381,y=263,385×594; 런웨이 x=154,y=263,385×594. 확장 완료 시 프리뷰 `410:8635`의 1920×1080 구성을 유지 |
| 8 | **DESIGN PHILOSOPHY** `397:6226` | 일상성·기능·디자인 철학 소개 | y=9670 (sticky 스크롤 구간으로 기존보다 1620px 이동). 내부 Figma 좌표는 유지: 메인 이미지 x=201,y=139,575×830; 디테일 이미지 x=816,y=496,288×384; 타이틀 x=1144,y=632,70px; 설명 x=1144,y=836,w=461; 버튼 x=1144,y=921,195×48 |
| 9 | **MATERIAL & CRAFT** `397:6237` | 소재와 제작 디테일 소개 | y=10750 (기존보다 1620px 이동). 내부 좌표 유지: 타이틀 래퍼 x=0,y=235,1920×611; 세 카드 이미지 각 359×544: 카드 01 x=181,y=338; 02 x=780,y=132; 03 x=1381,y=263 |
| 10 | **FOOTER** `397:6250` | 뉴스레터, 소셜/탐색 링크, 매장 찾기 및 마무리 | y=11830 (기존보다 1620px 이동). 내부 Figma 좌표와 레이아웃은 유지 |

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
| Valky | 대형 영문 제목, 시즌 메시지, 카드 타이틀 등 | 미확보; 웹폰트 라이선스 및 파일 확인 필요 |
| DM Sans | 보조 영문 텍스트와 확장 화면 COS 등 | 확보: src/assets/fonts/ DM Sans Variable WOFF2 정자·이탤릭 Latin 및 Latin Extended 서브셋, OFL 고지 포함 |
| Pretendard | 한국어 본문, 내비게이션, 버튼, 제품명 등 | 확보: src/assets/fonts/PretendardVariable.woff2, OFL 고지 포함 |

DM Sans와 Pretendard의 공식 파일 및 OFL 사용 조건을 확인했다. Valky는 파일과 웹폰트 라이선스를 확보하지 않았으며 임의 폰트 대체 금지.

## 이미지 및 SVG 에셋

기존 MCP 에셋 URL은 임시 URL이며 호출 시점에 따라 달라질 수 있다. 실제 확보된 원본과 로컬 경로, 검증 결과는 아래 「로컬 에셋 확보 결과 (2026-10-13)」 표를 기준으로 한다. 구현 시 임시 URL보다 로컬 파일을 사용한다.

디자인 컨텍스트가 사진 레이어를 SVG 래퍼 URL로 노출한 경우도 있었으나, 이번에는 개별 레이어 `download_assets` 응답의 원본 이미지(`rawImages[0]`)를 저장했다. 로컬 사진 파일은 PNG 원본이며, 실제 벡터 아이콘 SVG는 `src/assets/icons/`에 따로 저장했다.

### 메인 프레임

| 레이어/용도 | 형식 | Figma MCP 에셋 URL | 확보 상태 |
|---|---|---|---|
| `IMG_HERO_MAIN` | SVG | https://www.figma.com/api/mcp/asset/b6afe90e-171c-42f9-a081-6b1e4348f5d4.svg | 이전 임시 URL 기록; 로컬 확보 결과는 아래 표 참조 |
| `IMG_HERO_SUB` | SVG | https://www.figma.com/api/mcp/asset/372701eb-7995-4bc3-af49-ffc10f6617a2.svg | 이전 임시 URL 기록; 로컬 확보 결과는 아래 표 참조 |
| `IMG_QUIET_ELEGANCE` | SVG | https://www.figma.com/api/mcp/asset/3d3cf46b-3fdf-4d93-8a19-2afa351a51b9.svg | 이전 임시 URL 기록; 로컬 확보 결과는 아래 표 참조 |
| `IMG_TIMELESS_DESIGN` | SVG | https://www.figma.com/api/mcp/asset/96f5130f-0460-4e14-a0f9-a0d80aae2269.svg | 이전 임시 URL 기록; 로컬 확보 결과는 아래 표 참조 |
| `IMG_COLLECTION_01` | SVG | https://www.figma.com/api/mcp/asset/2d0eda00-ea69-45b5-9faf-8aacfe0652b6.svg | 이전 임시 URL 기록; 로컬 확보 결과는 아래 표 참조 |
| `IMG_COLLECTION_02` | SVG | https://www.figma.com/api/mcp/asset/7582c8f3-d6c6-423c-ac08-608c9f4b2d4f.svg | 이전 임시 URL 기록; 로컬 확보 결과는 아래 표 참조 |
| `IMG_COLLECTION_03` | SVG | https://www.figma.com/api/mcp/asset/f6ebf748-08c4-45f3-852d-92fe64eea299.svg | 이전 임시 URL 기록; 로컬 확보 결과는 아래 표 참조 |
| `IMG_PRODUCT_01` | SVG | https://www.figma.com/api/mcp/asset/c64b9fbb-651c-4819-83d8-bbc0b5b11348.svg | 이전 임시 URL 기록; 로컬 확보 결과는 아래 표 참조 |
| `IMG_PRODUCT_02` | SVG | https://www.figma.com/api/mcp/asset/c7d7bbfe-fa92-4b11-bb88-f59cd2a0b8d4.svg | 이전 임시 URL 기록; 로컬 확보 결과는 아래 표 참조 |
| `IMG_PRODUCT_03` | SVG | https://www.figma.com/api/mcp/asset/2c051d0a-5cf1-43fa-b125-c805d647f4bd.svg | 이전 임시 URL 기록; 로컬 확보 결과는 아래 표 참조 |
| `IMG_PRODUCT_04` | SVG | https://www.figma.com/api/mcp/asset/ecca7661-024a-4413-b930-e8fd273059c1.svg | 이전 임시 URL 기록; 로컬 확보 결과는 아래 표 참조 |
| `IMG_PRODUCT_05` | SVG | https://www.figma.com/api/mcp/asset/41614bcf-eaab-4bf6-af79-7e263551da35.svg | 이전 임시 URL 기록; 로컬 확보 결과는 아래 표 참조 |
| `IMG_PRODUCT_06` | SVG | https://www.figma.com/api/mcp/asset/645641c8-6f5d-4181-a821-930133907049.svg | 이전 임시 URL 기록; 로컬 확보 결과는 아래 표 참조 |
| `IMG_PRODUCT_07` | SVG | https://www.figma.com/api/mcp/asset/591b35c9-1ab9-4e8a-b942-3c4db5fc637b.svg | 이전 임시 URL 기록; 로컬 확보 결과는 아래 표 참조 |
| `IMG_PRODUCT_08` | SVG | https://www.figma.com/api/mcp/asset/dd5f5d9d-ec84-40e8-878c-4f73e23b9ac3.svg | 이전 임시 URL 기록; 로컬 확보 결과는 아래 표 참조 |
| `IMG_PRODUCT_09` | SVG | https://www.figma.com/api/mcp/asset/d6243e11-9798-4953-a1a6-2d8bd91caf7e.svg | 이전 임시 URL 기록; 로컬 확보 결과는 아래 표 참조 |
| `IMG_PRODUCT_10` | SVG | https://www.figma.com/api/mcp/asset/51490b90-1931-40f6-9607-d037b9479dfa.svg | 이전 임시 URL 기록; 로컬 확보 결과는 아래 표 참조 |
| `IMG_PRODUCT_11` | SVG | https://www.figma.com/api/mcp/asset/83dd888e-eb29-4ce8-9540-96a7897e0fe3.svg | 이전 임시 URL 기록; 로컬 확보 결과는 아래 표 참조 |
| `IMG_COLLECTION_EDIT` | SVG | https://www.figma.com/api/mcp/asset/7e0a4201-57bc-4813-aa2e-a3d3b01d80b7.svg | 이전 임시 URL 기록; 로컬 확보 결과는 아래 표 참조 |
| `IMG_STORY_RUNWAY` | SVG | https://www.figma.com/api/mcp/asset/13b07cc5-b7e9-49a7-8b48-6910be20ca87.svg | 이전 임시 URL 기록; 로컬 확보 결과는 아래 표 참조 |
| `IMG_STORY_CAMPAIGN` | SVG | https://www.figma.com/api/mcp/asset/bd92234a-2f31-4746-b3ff-583f650200f8.svg | 이전 임시 URL 기록; 로컬 확보 결과는 아래 표 참조 |
| `IMG_STORY_LOOKBOOK` | SVG | https://www.figma.com/api/mcp/asset/cb240ec5-6a8d-41e3-86a4-fab1cae5b7e6.svg | 이전 임시 URL 기록; 로컬 확보 결과는 아래 표 참조 |
| `IMG_DESIGN_MAIN` | PNG | https://www.figma.com/api/mcp/asset/f67d0bcc-f1eb-472c-99d1-84f4bdd8462b.png | 이전 임시 URL 기록; 로컬 확보 결과는 아래 표 참조 |
| `IMG_DESIGN_DETAIL` | PNG | https://www.figma.com/api/mcp/asset/663239ad-436c-4af8-9315-d61a870a8f7a.png | 이전 임시 URL 기록; 로컬 확보 결과는 아래 표 참조 |
| `IMG_CRAFT_01` | SVG | https://www.figma.com/api/mcp/asset/bc8cb90a-b1ef-464c-96d1-e8cab66c17f3.svg | 이전 임시 URL 기록; 로컬 확보 결과는 아래 표 참조 |
| `IMG_CRAFT_02` | SVG | https://www.figma.com/api/mcp/asset/f0daea61-4a25-4751-80c6-0113688bac33.svg | 이전 임시 URL 기록; 로컬 확보 결과는 아래 표 참조 |
| `IMG_CRAFT_03` | SVG | https://www.figma.com/api/mcp/asset/2b41899e-5fad-42e1-b959-b3ff50b99f65.svg | 이전 임시 URL 기록; 로컬 확보 결과는 아래 표 참조 |
| `guidance:right-arrow` 공통 화살표 | SVG | https://www.figma.com/api/mcp/asset/944512b3-e1ab-4f05-89cc-d5e143f3c56c.svg | 이전 임시 URL 기록; 로컬 확보 결과는 아래 표 참조 |

### COS STORIES 확장 프레임

| 레이어/용도 | 형식 | Figma MCP 에셋 URL | 확보 상태 |
|---|---|---|---|
| 전체 화면 배경 `imgCosStories` | PNG | https://www.figma.com/api/mcp/asset/cdf01f01-5e64-4d92-ba39-9ba14144a413.png | 이전 임시 URL 기록; 로컬 확보 결과는 아래 표 참조 |
| `guidance:right-arrow` 버튼 화살표 | SVG | https://www.figma.com/api/mcp/asset/b41b15a0-b6ee-4a1d-9756-0d9eb0667307.svg | 이전 임시 URL 기록; 로컬 확보 결과는 아래 표 참조 |

## 구현 및 검수 단계

1. Figma의 최신 원본 프레임과 각 하위 레이어의 수치·에셋을 확인한다.
2. 원본 이미지/SVG 및 폰트를 확보하고 프로젝트 내 배치 경로를 기록한다. 확보하지 못한 파일은 대체하지 않고 확인 필요로 남긴다.
3. 1920px 데스크톱 정적 레이아웃을 섹션 순서대로 구현한다.
4. Figma 정적 프레임(11290px)과 sticky 구간을 포함한 구현 높이(12910px)를 구분해 검수한다.
5. COS STORIES 확장 화면을 별도 정적 UI로 구현하고 별도 비교 검수한다.
6. 인터랙션 및 모바일/반응형은 정적 화면 검수 후 별도 작업으로 진행한다.

## 확인 필요 항목

- 제품 카드 01–11의 모든 세부 위치/치수와 화면 경계에서의 오버플로우·크롭 검수.
- 메인 프레임의 모든 타이포그래피 세부 수치, 텍스트 줄바꿈 및 버튼 상태.
- 세 폰트의 실제 파일 확보 여부, 필요한 weight 및 사용 권한.
- MCP가 반환한 모든 임시 에셋 URL의 장기 보관용 로컬 원본 확보.
- 모바일/태블릿 레이아웃 및 모든 인터랙션 동작은 별도 후속 명세 대상.

## 로컬 에셋 확보 결과 (2026-10-13)

Figma MCP에서 메인 프레임 `397:6139` 및 STORIES 확장 프레임 `410:8635`를 다시 조회했다. 각 이미지 레이어 또는 에셋이 속한 개별 레이어 노드로 `download_assets`를 요청했다. `rawImages[0]` 원본 파일을 우선 저장했으며, 이는 Figma 프레임 전체의 렌더 export가 아니다. 저장된 원본 이미지는 파일 시그니처와 디코딩을 확인했고 실제 형식은 PNG다. 원본 픽셀 크기는 로컬 파일에서 측정했으며, 화면상 배치 크기와는 별개다.

### 메인 랜딩 이미지 (10개 섹션)

| 섹션 | Figma 레이어명 (노드) | 원본 픽셀 | 형식 | 로컬 파일 |
|---|---|---:|---|---|
| HERO | `IMG_HERO_MAIN` (`397:6141`) | 1122×1402 | PNG 원본 | `src/assets/images/hero/IMG_HERO_MAIN.png` |
| HERO | `IMG_HERO_SUB` (`397:6142`) | 1254×1254 | PNG 원본 | `src/assets/images/hero/IMG_HERO_SUB.png` |
| SEASON MESSAGE | `IMG_QUIET_ELEGANCE` (`397:6160`) | 1696×927 | PNG 원본 | `src/assets/images/season-message/IMG_QUIET_ELEGANCE.png` |
| SEASON MESSAGE | `IMG_TIMELESS_DESIGN` (`397:6162`) | 1697×927 | PNG 원본 | `src/assets/images/season-message/IMG_TIMELESS_DESIGN.png` |
| COLLECTION INTRO | `IMG_COLLECTION_01` (`397:6167`) | 1093×1438 | PNG 원본 | `src/assets/images/collection-intro/IMG_COLLECTION_01.png` |
| COLLECTION INTRO | `IMG_COLLECTION_02` (`397:6166`) | 1100×1429 | PNG 원본 | `src/assets/images/collection-intro/IMG_COLLECTION_02.png` |
| COLLECTION INTRO | `IMG_COLLECTION_03` (`397:6168`) | 1093×1438 | PNG 원본 | `src/assets/images/collection-intro/IMG_COLLECTION_03.png` |
| NEW ARRIVALS_1 | `IMG_PRODUCT_01` (`397:6173`) | 1073×1465 | PNG 원본 | `src/assets/images/new-arrivals-1/IMG_PRODUCT_01.png` |
| NEW ARRIVALS_1 | `IMG_PRODUCT_02` (`397:6177`) | 1073×1466 | PNG 원본 | `src/assets/images/new-arrivals-1/IMG_PRODUCT_02.png` |
| NEW ARRIVALS_1 | `IMG_PRODUCT_03` (`397:6181`) | 1073×1466 | PNG 원본 | `src/assets/images/new-arrivals-1/IMG_PRODUCT_03.png` |
| NEW ARRIVALS_1 | `IMG_PRODUCT_04` (`397:6185`) | 1073×1466 | PNG 원본 | `src/assets/images/new-arrivals-1/IMG_PRODUCT_04.png` |
| NEW ARRIVALS_1 | `IMG_PRODUCT_05` (`397:6189`) | 1073×1466 | PNG 원본 | `src/assets/images/new-arrivals-1/IMG_PRODUCT_05.png` |
| NEW ARRIVALS_1 | `IMG_PRODUCT_06` (`397:6193`) | 1073×1466 | PNG 원본 | `src/assets/images/new-arrivals-1/IMG_PRODUCT_06.png` |
| NEW ARRIVALS_1 | `IMG_PRODUCT_07` (`397:6198`) | 1061×1483 | PNG 원본 | `src/assets/images/new-arrivals-1/IMG_PRODUCT_07.png` |
| NEW ARRIVALS_2 | `IMG_PRODUCT_08` (`397:6285`) | 1073×1466 | PNG 원본 | `src/assets/images/new-arrivals-2/IMG_PRODUCT_08.png` |
| NEW ARRIVALS_2 | `IMG_PRODUCT_09` (`397:6273`) | 1024×1536 | PNG 원본 | `src/assets/images/new-arrivals-2/IMG_PRODUCT_09.png` |
| NEW ARRIVALS_2 | `IMG_PRODUCT_10` (`397:6277`) | 1073×1466 | PNG 원본 | `src/assets/images/new-arrivals-2/IMG_PRODUCT_10.png` |
| NEW ARRIVALS_2 | `IMG_PRODUCT_11` (`397:6281`) | 1073×1466 | PNG 원본 | `src/assets/images/new-arrivals-2/IMG_PRODUCT_11.png` |
| COLLECTION EDIT | `IMG_COLLECTION_EDIT` (`397:6207`) | 1672×941 | PNG 원본 | `src/assets/images/collection-edit/IMG_COLLECTION_EDIT.png` |
| COS STORIES | `IMG_STORY_CAMPAIGN` (`397:6214`) | 1030×1527 | PNG 원본 | `src/assets/images/cos-stories/IMG_STORY_CAMPAIGN.png` |
| COS STORIES | `IMG_STORY_LOOKBOOK` (`397:6215`) | 1009×1559 | PNG 원본 | `src/assets/images/cos-stories/IMG_STORY_LOOKBOOK.png` |
| COS STORIES | `IMG_STORY_RUNWAY` (`397:6216`) | 1009×1559 | PNG 원본 | `src/assets/images/cos-stories/IMG_STORY_RUNWAY.png` |
| DESIGN PHILOSOPHY | `IMG_DESIGN_MAIN` (`434:1610`) | 1044×1507 | PNG 원본 | `src/assets/images/design-philosophy/IMG_DESIGN_MAIN.png` |
| DESIGN PHILOSOPHY | `IMG_DESIGN_DETAIL` (`434:1604`) | 1086×1448 | PNG 원본 | `src/assets/images/design-philosophy/IMG_DESIGN_DETAIL.png` |
| MATERIAL & CRAFT | `IMG_CRAFT_01` (`397:6245`) | 1019×1544 | PNG 원본 | `src/assets/images/material-craft/IMG_CRAFT_01.png` |
| MATERIAL & CRAFT | `IMG_CRAFT_02` (`397:6242`) | 1018×1544 | PNG 원본 | `src/assets/images/material-craft/IMG_CRAFT_02.png` |
| MATERIAL & CRAFT | `IMG_CRAFT_03` (`397:6248`) | 1019×1543 | PNG 원본 | `src/assets/images/material-craft/IMG_CRAFT_03.png` |
| FOOTER | 이미지 레이어 없음 | — | — | 이미지 에셋 없음 |

### COS STORIES 확장 이미지 및 SVG

| Figma 레이어/용도 | 노드 | 원본 크기/형식 | 로컬 파일 | 결과 |
|---|---|---|---|---|
| 배경 이미지 `imgCosStories` | `410:8635` 내 배경 이미지 fill | 1030×1527 PNG 원본 | `src/assets/images/cos-stories-expanded/IMG_COS_STORIES_BACKGROUND.png` | 저장·검증 |
| 메인 화살표 `guidance:right-arrow` | 메인 랜딩 공통 아이콘 | SVG, viewBox 16×21 | `src/assets/icons/guidance_right_arrow.svg` | 저장·SVG 루트 검증 |
| 확장 화면 화살표 `guidance:right-arrow` | `410:8678` | SVG, viewBox 16×21 | `src/assets/icons/guidance_right_arrow_stories.svg` | 저장·SVG 루트 검증 |

확장 화면 배경과 메인 `IMG_STORY_CAMPAIGN`은 SHA-256 해시가 동일하다. 같은 원본 이미지를 서로 다른 Figma 용도/레이어명에 맞춰 두 위치에 보관했다.

### 확보 요약 및 미확인

- 메인 랜딩 원본 이미지 27개: HERO 2, SEASON MESSAGE 2, COLLECTION INTRO 3, NEW ARRIVALS_1 7, NEW ARRIVALS_2 4, COLLECTION EDIT 1, COS STORIES 3, DESIGN PHILOSOPHY 2, MATERIAL & CRAFT 3, FOOTER 0.
- COS STORIES 확장 배경 원본 이미지 1개. 확장 포함 이미지 28개, SVG 아이콘 2개를 저장했다.
- 프로젝트 기존 `src/assets/hero.png`, `react.svg`, `vite.svg`는 수정·덮어쓰기·삭제하지 않았다. 기존 `hero.png`와 Figma 레이어 에셋의 동일성은 확인하지 않았으며 신규 원본과 혼용하지 않는다.
- 이미지 노드 원본을 저장했으며 전체 프레임 렌더 PNG는 사용하지 않았다. Figma의 정확한 이미지 fill Crop/Fill/Fit 및 마스크 좌표는 다운로드 결과에 없어 확인 필요하다. 기존 표시 프레임 치수 표를 기준으로 레이아웃 단계에서 크롭을 검수한다.
- 폰트 파일은 다운로드하지 않았다. Valky, DM Sans, Pretendard의 파일·라이선스·weight별 확보는 여전히 확인 필요하다.
- 다운로드 실패: 없음.
## 폰트 확보 결과 (2026-10-13)

공식 배포 저장소에서 DM Sans와 Pretendard만 확보했다. 폰트는 Figma 적용용 원본 가변 파일이며, CSS에서 아래 굵기/스타일로 선택해 쓸 수 있다. 기존 문서의 미확인 수치는 확정값으로 바꾸지 않았다.

### 로컬 파일과 라이선스

| 폰트 | 로컬 파일 | 포맷 / 크기 | 사용 스타일 | 글리프 범위 및 웹 임베딩 |
|---|---|---|---|---|
| DM Sans | src/assets/fonts/DM_Sans-VF-Latin.woff2, src/assets/fonts/DM_Sans-VF-Latin-Ext.woff2 | WOFF2 가변, 62,724 bytes / 31,292 bytes | Regular 400, Light 300, ExtraLight 200 | Latin 및 Latin Extended, weight 100–1000 / optical size 축. 한글 글리프는 포함되지 않음. SIL OFL 1.1 웹 임베딩 가능 |
| DM Sans Italic | src/assets/fonts/DM_Sans-Italic-VF-Latin.woff2, src/assets/fonts/DM_Sans-Italic-VF-Latin-Ext.woff2 | WOFF2 가변, 76,248 bytes / 40,840 bytes | ExtraLight Italic 200 italic | Latin 및 Latin Extended, italic weight 100–1000 가변. 한글 글리프는 포함되지 않음. SIL OFL 1.1 웹 임베딩 가능 |
| Pretendard | src/assets/fonts/PretendardVariable.woff2 | WOFF2 가변 폰트, 2,057,688 bytes | Regular 400, Medium 500, SemiBold 600 | 공식 프로젝트가 한글 및 다국어 사용을 안내하고 웹 Variable 파일을 제공한다. SIL OFL 1.1로 웹 임베딩 가능 |

- DM Sans 공식 배포 출처: Google Fonts CSS API 및 fonts.gstatic.com의 WOFF2 파일. 정자·이탤릭 각각 Latin과 Latin Extended 서브셋을 저장했다. 서브셋은 영문 및 라틴 확장 글리프 범위이며 한글은 포함되지 않는다.
- Pretendard 공식 파일 출처: orioncactus/pretendard의 web/variable/woff2 배포 디렉터리.
- 원본 라이선스와 저작권 고지를 src/assets/fonts/OFL-DM-Sans.txt, src/assets/fonts/OFL-Pretendard.txt에 보존했다. OFL은 글꼴 파일 단독 판매를 금지하고, 소프트웨어와 함께 배포할 때 라이선스 및 저작권 고지를 포함하도록 한다.
- 실제 포맷은 파일 시그니처로 확인했다: WOFF2 wOF2. 파일 바이트 크기는 위 표와 같다. 폰트 조사 당시 프로젝트 내 폰트 파일은 없었다.

### 폰트별 굵기 매핑

| Figma 요청 스타일 | 로컬 파일 | CSS 굵기/스타일 |
|---|---|---|
| DM Sans Regular | DM_Sans-VF-Latin.woff2 + DM_Sans-VF-Latin-Ext.woff2 | 400 / normal |
| DM Sans Light | DM_Sans-VF-Latin.woff2 + DM_Sans-VF-Latin-Ext.woff2 | 300 / normal |
| DM Sans ExtraLight | DM_Sans-VF-Latin.woff2 + DM_Sans-VF-Latin-Ext.woff2 | 200 / normal |
| DM Sans ExtraLight Italic | DM_Sans-Italic-VF-Latin.woff2 + DM_Sans-Italic-VF-Latin-Ext.woff2 | 200 / italic |
| Pretendard Regular | PretendardVariable.woff2 | 400 / normal |
| Pretendard Medium | PretendardVariable.woff2 | 500 / normal |
| Pretendard SemiBold | PretendardVariable.woff2 | 600 / normal |

### Valky 미확보

- Valky Regular 파일과 웹폰트 라이선스는 확보하지 않았다. 임의 대체 및 다운로드 없이 미확보 상태로 둔다.
- 공식 Kaligra 정책상 웹사이트에 폰트를 임베드하려면 Webfont 라이선스가 필요하다. Valky Regular 제품 파일의 실제 웹 포맷/패키지 구성은 확인 필요하다.

## Figma MCP 타이포그래피 확인값

아래는 메인 397:6139와 확장 화면 410:8635 디자인 컨텍스트에서 확인된 주요 값이다. 응답에 제공되지 않은 상세 값은 추정하지 않는다.

| 섹션 / 프레임 | 주요 레이어 | 폰트·굵기 | 크기 | 줄 간격 / 자간 | 정렬 / 텍스트 영역 / 줄바꿈 |
|---|---|---|---:|---|---|
| HERO | MODERN 397:6149 | DM Sans ExtraLight | 300px | 줄 간격 확인 필요 / -6px | 1529×408px, 왼쪽 정렬 클래스 없음, 한 줄 |
| HERO | FORM 397:6150 | Valky Regular | 350px | 줄 간격 확인 필요 / -7px | 1529×304px, 우측 정렬, 한 줄 |
| SEASON MESSAGE | Quiet Elegance 397:6159, Timeless Design 397:6164 | Valky Regular + DM Sans ExtraLight 혼합 | 130px | normal / 자간 확인 필요 | 각 898×169px / 973×169px, 각각 한 줄 |
| COLLECTION INTRO | COS 397:6169 | Valky Regular | 300px | normal / 자간 확인 필요 | 메타데이터 609×341px, 한 줄 |
| COLLECTION INTRO | 설명 397:6170 | Pretendard Regular | 20px | 1.35 / +0.2px | 273×81px, 3줄: 절제된 실루엣과 섬세한 디테일로 / 익숙한 형태에 새로운 균형을 더한 / COS 2026 봄·여름 컬렉션입니다. |
| NEW ARRIVALS_1 | NEW ARRIVALS 397:6203–6205 | DM Sans ExtraLight Italic | 96px | normal / 자간 확인 필요 | 래퍼 폭 435px, 왼쪽 정렬, NEW와 ARRIVALS 두 줄 |
| NEW ARRIVALS_1·2 | 상품명 예: TXT_PRODUCT_NAME_01 | Pretendard Regular | 16px | normal / 기본 자간 | 내용 기반 폭, 한 줄 제한. 예: 체크 오버사이즈 블레이저 |
| NEW ARRIVALS_2 | VIEW ALL 397:6527 | Pretendard Medium | 16px | normal / 자간 확인 필요 | 가운데 정렬, 텍스트 폭 122px, 한 줄 |
| COLLECTION EDIT | 설명 397:6209 | Pretendard Regular | 16px | 1.35 / 기본 자간 | 180px 영역, 세 줄: 정제된 실루엣과 / 섬세한 균형으로 완성한 / 새로운 테일러링 |
| COLLECTION EDIT | TAILORING 397:6212 | Valky Regular | 36px | normal / 기본 자간 | 인스턴스 영역 184px, 한 줄 |
| COS STORIES | CAMPAIGN, SS26 397:6217–6218 | Valky Regular | 150px | normal / 기본 자간 | SS26 박스 334×114px, 각 한 줄 |
| COS STORIES | LOOKBOOK, RUNWAY 397:6219–6220 | DM Sans Light | 50px | normal / 기본 자간 | 폭 확인 필요, 각 한 줄 |
| DESIGN PHILOSOPHY | 제목 434:1635 | Valky Regular | 70px | 1.1 / 기본 자간 | 387×154px 메타데이터 박스, MADE FOR / EVERYDAY 두 줄 |
| DESIGN PHILOSOPHY | 설명 434:1668 | Pretendard Regular | 16px | 1.4 / 기본 자간 | 461px 폭, 두 줄: 형태와 기능의 균형을 바탕으로 일상의 움직임을 고려한 디자인을 제안하며 / 절제된 실루엣과 섬세한 디테일로 오래도록 함께할 옷을 만듭니다. |
| MATERIAL & CRAFT | MATERIALS, SHAPED WITH, CARE 397:6238–6240 | Valky Regular | 180px | 1.15 / 기본 자간 | 각각 가운데 정렬, 폭 1535px / 1920px / 738px, 각 한 줄 |
| MATERIAL & CRAFT | 카드 설명 397:6249 등 | Pretendard Regular | 20px | normal / 기본 자간 | 카드 폭 359px, 예: DETAILS THAT MATTER 한 줄 |
| FOOTER | DISCOVER, THE WORLD OF, COS 397:6252–6254 | Valky Regular | 120px | normal / 자간 확인 필요 | 각각 1005×136px, 세 레이어 각각 한 줄 |
| FOOTER | NEWSLETTER, SIGN UP 397:6258–6259 | DM Sans Regular | 24px | normal / 자간 확인 필요 | 각각 한 줄 |
| STORIES 확장 | WRAP_CAMPAIGN_TITLE 410:8670 | Valky Regular | 250px | normal / 자간 확인 필요 | 가운데 정렬, 래퍼 1920×609px, CAMPAIGN / SS26 두 줄 |
| STORIES 확장 | 설명 410:8672 | Pretendard SemiBold | 18px | 1.6 / 자간 확인 필요 | 가운데 정렬, 450px 폭, 4줄 |
| STORIES 확장 | DISCOVER MORE 410:8679 | Pretendard Medium | 16px | normal / 자간 확인 필요 | 가운데 정렬, 텍스트 폭 126px, 한 줄 |
| STORIES 확장 | COS 410:8681 | DM Sans Light | 54px | normal / -1.08px | 가운데 정렬, 한 줄 |

STORIES 확장 설명의 줄바꿈:
- 정제된 테일러링과 유연한 실루엣을 중심으로
- 절제된 형태와 자연스러운 움직임을 담아냅니다.
- 가벼운 소재와 섬세한 디테일의 조화를 통해
- COS가 제안하는 2026 봄·여름의 새로운 균형을 만나보세요.

Figma 응답에 명시되지 않은 일부 정렬, 자간, 텍스트 영역 높이, 줄 간격은 확인 필요로 남긴다. DM Sans/Pretendard 파일 확보는 완료했으나 폰트 적용 CSS와 실제 브라우저 렌더링 검수는 후속 단계다.
