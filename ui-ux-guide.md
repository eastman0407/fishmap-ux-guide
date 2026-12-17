# 모바일 앱 UI/UX 디자인 가이드북

2026-12-17 | 모바일 앱 UI/UX 학습 및 개발 참고용. 기존 대화를 통합한 요약 가이드이며, 공식 자료의 최신 원문은 이번 작성에서 재검증하지 않았다.

## 목차
- [1. 버튼](#1-버튼)
- [2. 입력 컨트롤](#2-입력-컨트롤)
- [3. 페이지 시현](#3-페이지-시현)
- [4. 탐색 구조](#4-탐색-구조)
- [5. 전환 효과](#5-전환-효과)
- [6. UI 구성 요소](#6-UI-구성-요소)
- [7. 레이아웃](#7-레이아웃)
- [8. 레이어](#8-레이어)
- [9. 스크롤](#9-스크롤)
- [10. 제스처](#10-제스처)
- [11. 디자인 토큰](#11-디자인-토큰)
- [12. 타이포그래피](#12-타이포그래피)
- [13. 색상과 테마](#13-색상과-테마)
- [14. 모션](#14-모션)
- [15. 정보 구조와 UX](#15-정보-구조와-UX)
- [16. 접근성과 규격](#16-접근성과-규격)
- [17. 상태와 로딩](#17-상태와-로딩)
- [18. 성능과 QA](#18-성능과-QA)
- [19. FishMap 적용 예시](#19-FishMap-적용-예시)
- [20. 학습 로드맵](#20-학습-로드맵)

## 1. 버튼

- Filled: 주요 행동; Tonal: 보조 강조; Outlined: 대안; Text: 낮은 강조; Elevated: 그림자; Icon: 아이콘 전용; FAB 및 Extended FAB: 떠 있는 주요 행동
- Primary, Secondary, Tertiary: 중요도; Destructive, Success, Neutral: 의미
- Default, Hover, Pressed, Focused, Disabled, Loading, Selected, Success, Error: 상태
- Square, Rounded, Pill, Gradient, Glassmorphism, Neumorphism, Brutalism: 외형
- Inline, Sticky, Floating, Toolbar, Dialog: 배치; Scale, Ripple, Opacity, Color, Elevation, Spring, Morphing: 반응; Haptic: 진동

### 버튼 배치

![본문 안](media/example-02.svg)
![하단 고정](media/example-03.svg)
![플로팅](media/example-04.svg)
![도구 모음](media/example-05.svg)
![하단 탐색](media/example-06.svg)
![대화상자](media/example-07.svg)

### 버튼 외형

![그라데이션](media/example-09.svg)
![반투명](media/example-10.svg)
![부드러운 음영](media/example-11.svg)

[버튼 애니메이션 체험 열기](https://eastman0407.github.io/fishmap-ux-guide/#button-motion)

## 2. 입력 컨트롤

- Switch: 켜기/끄기; Segmented: 소수의 배타적 선택; Radio: 단일 선택; Checkbox: 다중 선택; Filter chip: 조건 선택; Dropdown: 많은 선택지; Stepper: 단계 증감; Toggle icon: 즐겨찾기; Slider: 연속 값

[입력 컨트롤 체험 열기](https://eastman0407.github.io/fishmap-ux-guide/#input-practice)

## 3. 페이지 시현

- Full screen: 독립 화면; Modal dialog: 확인 및 경고; Bottom sheet: 하단 패널; Side drawer: 측면 메뉴; Popover: 기준 요소 주변 팝업; Accordion: 인라인 확장; Split view: 동시 표시; Toast/Snackbar: 일시적 알림
- Bottom sheet: Peek/Half/Expanded; Detent 또는 Snap point: 정지 높이; Modal/Non-modal: 배경 조작 제한 여부; Draggable/Persistent: 드래그 및 지속 표시

### 화면을 보여 주는 방식

![전체 화면](media/example-14.svg)
![중앙 팝업](media/example-15.svg)
![하단 시트](media/example-16.svg)
![측면 패널](media/example-17.svg)
![부분 팝업](media/example-18.svg)
![접기·펼치기](media/example-19.svg)
![분할 화면](media/example-20.svg)
![일시적 알림](media/example-21.svg)

## 4. 탐색 구조

- Stack: 계층 이동; Tab: 동일 계층; Pager: 스와이프; Wizard: 단계별 작업; Hub & Spoke: 홈 중심; Nested: 하위 탐색; Master-detail: 목록과 상세; Anchor: 페이지 내부; Deep link: 직접 진입; Breadcrumb: 상위 경로

### 화면 탐색 구조

![목록에서 상세로](media/example-22.svg)
![탭](media/example-23.svg)
![가로 페이지](media/example-24.svg)
![단계별 진행](media/example-25.svg)

## 5. 전환 효과

- Slide: 좌우; Slide Up: 상향; Fade: 투명도; Crossfade: 교차 투명도; Scale: 확대/축소; Shared Element: 공통 요소 연결; Container Transform: 컨테이너 확장; Reveal: 특정 위치에서 펼침; Flip: 뒤집기; Parallax: 속도 차이; Instant: 즉시 전환

[페이지 전환 애니메이션 체험 열기](https://eastman0407.github.io/fishmap-ux-guide/#page-transition)

## 6. UI 구성 요소

- App bar: 제목과 도구; Navigation bar: 주요 메뉴; Search bar/Text field: 검색 및 입력; Card/List item: 정보 묶음 및 반복 항목; Badge: 상태와 수량; Avatar: 프로필; Tooltip: 기능 설명; Tabs: 콘텐츠 전환

### 콘텐츠 표시 방식

![목록](media/example-29.svg)
![그리드](media/example-30.svg)
![카드](media/example-31.svg)
![메이슨리](media/example-32.svg)
![캐러셀](media/example-33.svg)
![대시보드](media/example-34.svg)
![타임라인](media/example-35.svg)
![피드](media/example-36.svg)
![섹션](media/example-37.svg)

## 7. 레이아웃

- Vertical/Horizontal: 축 정렬; Grid: 격자; Stack: 겹침; Flex/Wrap: 유동 배치; Constraint: 제약조건; Fixed/Sticky: 위치 고정; Responsive/Adaptive: 유동 크기 및 구조 변경
- List, Grid, Card, Masonry, Carousel, Dashboard, Timeline, Feed, Section: 콘텐츠 구성
- Breakpoint: 구조 변경 기준; Safe area/Window insets: 시스템 영역 고려

### 레이아웃 비교

![세로](media/example-39.svg)
![가로](media/example-40.svg)
![그리드](media/example-41.svg)
![쌓기](media/example-42.svg)
![줄바꿈](media/example-43.svg)
![제약](media/example-44.svg)
![고정](media/example-45.svg)
![붙임](media/example-46.svg)
![반응형](media/example-47.svg)

### 화면 크기에 따른 배치

![폰·태블릿·큰 화면 비교](media/example-74.svg)

## 8. 레이어

- Z-index: 표시 순서; Elevation/Shadow: 시각적 깊이; Scrim: 배경 어둡게; Backdrop blur: 배경 흐림; Overlay: 화면 위 요소; Clipping: 영역 밖 자르기; Portal: 별도 상위 렌더링 영역
- 지도 → 마커 → 도구 → 시트 → 모달 순서 예시

### 지도 위 정보의 층

![지도, 마커, 상태창, 팝업의 순서](media/example-48.svg)

## 9. 스크롤

- Vertical/Horizontal: 방향; Sticky/Collapsing header: 제목 고정/축소; Snap: 정해진 위치 정렬; Nested: 중첩; Inertial: 관성; Overscroll: 끝단 효과; Scroll restoration: 위치 복원; Virtual scroll: 필요한 항목만 렌더링

[스크롤 방식 체험 열기](https://eastman0407.github.io/fishmap-ux-guide/#scroll-practice)

## 10. 제스처

- Tap, Double tap, Long press, Press down/up, Hold, Repeat, Swipe, Drag, Pinch in/out, Rotate, Edge swipe, Hover, Right click
- 일반 버튼은 손을 뗄 때 실행하고 취소 가능하게 설계한다. 지도 이동, 시트 드래그, 내부 스크롤, 시스템 뒤로 가기 충돌을 검증한다.

### 터치 제스처

![탭](media/example-50.svg)
![두 번 탭](media/example-51.svg)
![길게 누르기](media/example-52.svg)
![밀기](media/example-53.svg)
![끌기](media/example-54.svg)
![오므리기](media/example-55.svg)
![벌리기](media/example-56.svg)
![회전](media/example-57.svg)
![가장자리 밀기](media/example-58.svg)

## 11. 디자인 토큰

- Primitive: blue-500, space-16; Semantic: color-primary, color-error; Component: button-primary-bg, card-radius
- Color, Spacing, Radius, Typography, Elevation, Motion 토큰을 정의한다. 간격 예시: 4, 8, 12, 16, 24, 32, 48, 64. 플랫폼별 단위를 사용한다.

## 12. 타이포그래피

- Display, Headline, Title, Body, Caption, Overline: 정보 위계; Font family, Weight, Size, Line height, Letter spacing: 글자 규격; Truncation, Line clamp: 넘침 처리; Dynamic type/Font scaling: 글자 확대; Tabular numbers: 숫자 정렬

## 13. 색상과 테마

- Primary, Secondary, Surface, Background, On Surface, Outline, Success, Warning, Error, Disabled: 색상 역할
- Light/Dark/System 테마에서 의미 토큰을 재매핑하고 대비를 확인한다.

## 14. 모션

- Duration: 시간; Delay: 지연; Easing: 속도 변화; Linear, Ease-in, Ease-out, Ease-in-out, Spring: 움직임 곡선; Stagger: 순차 표시; Morphing: 형태 변화; Keyframe: 시간별 상태; Interruptible: 중단 가능; Gesture-driven: 제스처 연동; Reduced motion: 움직임 감소

[모션 디자인 비교 열기](https://eastman0407.github.io/fishmap-ux-guide/#motion-comparison)

## 15. 정보 구조와 UX

- Sitemap: 페이지 계층; User flow: 목적 달성 경로; Task flow: 작업 순서; User journey: 전체 경험; Wireframe: 배치; Mockup: 정적 시안; Prototype: 조작 가능한 시안
- Affordance, Signifier, Feedback, Consistency, Discoverability, Cognitive load, Progressive disclosure, Error prevention/recovery, Recognition over recall
- Fitts 법칙: 크기와 거리가 조작 난이도에 영향; Hick 법칙: 선택 복잡성이 의사결정 시간에 영향

## 16. 접근성과 규격

- Android 권장 터치 영역 48×48dp, iOS 일반 권장 44×44pt. WCAG 2.2 AA 웹 기준 일반 텍스트 4.5:1, 큰 텍스트 3:1 (예외 있음).
- Screen reader, Accessible label, Focus order, Font scaling, Reduced motion 지원. 색상만으로 상태를 전달하지 않는다.
- 프로젝트 예시: 버튼 높이 48~56dp, 아이콘 20~24dp, 간격 8~12dp, 좌우 여백 16~24dp, 모서리 8~16dp, 글자 14~16sp.
- 프로젝트 예시: 버튼 모션 100~200ms, 페이지 200~300ms, 팝업 150~250ms, 시트 250~350ms, Scrim 30~50%, 시트 모서리 16~28dp, Snap 20/50/90%. 강제 표준이 아니다.

## 17. 상태와 로딩

- Initial, Loading, Success, Empty, Error, Offline, Stale, Refreshing, Permission denied, Partial success, Unsaved changes
- Splash, Spinner, Progress bar, Skeleton, Shimmer, Lazy loading, Progressive loading, Infinite scroll, Pull to refresh, Pagination
- Optimistic UI: 예상 결과를 먼저 반영하고 실패 시 복구. 이전 화면의 지도 위치, 확대, 필터, 스크롤을 유지한다.

### 데이터 상태의 흐름

![불러오기에서 성공·빈 화면·오류로](media/example-78.svg)

## 18. 성능과 QA

- Lazy rendering, Virtualization, Caching, Prefetching, Debounce, Throttle, Memoization, Marker clustering, LOD, State restoration
- 작은 화면, 가로 모드, 큰 글자, 다크모드, 오프라인, 권한 거부, 중복 터치, 뒤로 가기, 제스처 충돌, 갱신 실패를 시험한다.

### 지도 마커 성능

![확대 시 개별 마커](media/example-79.svg)
![축소 시 마커 묶음](media/example-80.svg)

## 19. FishMap 적용 예시

- 지도 유지 + Non-modal bottom sheet: 포인트 요약; Expanded sheet: 상세; Modal sheet: 필터; Popover: 레이어; Switch: 금지구역; Slider: 투명도
- Segmented: 워킹/선상; Filter chip: 어종; Dropdown: 월; Icon button: 현재 위치; Extended FAB: 포인트 추가
- Card/Feed: 조황; Stack: 상세; Dashboard/Pager: 물때; Grid/Full screen: 도감; Full screen modal: 등록; Dialog: 삭제; Snackbar: 저장; Section list: 설정
- 지도 상태 보존, 데이터 확인 시점 표시, 오프라인 대응. 공통 버튼 속성: variant, role, size, shape, icon, state, animation, fullWidth, haptic. 현재 소스 감사 결과가 아닌 설계 예시다.

### FishMap 설계 예시

![지도 위 포인트 추가 버튼](media/example-13.svg)

### 지도 위 포인트 정보

![하단 시트로 포인트 정보 표시](media/example-27.svg)

### FishMap 정보 구조

![지도·조황·물때·설정](media/example-77.svg)

## 20. 학습 로드맵

- 기초 → 컴포넌트 → 레이아웃 → 탐색 → 인터랙션 → 모션 → 정보 구조 → UX → 접근성 → 디자인 시스템 → UI 엔지니어링 → 사용자 조사 및 QA

## 공식 참고자료
- [Material Design 3](https://m3.material.io/)
- [Android 디자인](https://developer.android.com/design)
- [Android 버튼](https://developer.android.com/develop/ui/compose/components/button)
- [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/)
- [Apple Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets)
- [Fluent 2](https://fluent2.microsoft.design/)
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
