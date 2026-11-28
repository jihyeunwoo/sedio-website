# SEDIO — 사무용 의자 회사 홈페이지

가상의 사무용 의자 브랜드 **SEDIO**의 회사 홈페이지입니다.
HTML, CSS, JavaScript만으로 만들고 GitHub Pages로 배포하는 것을 목표로 합니다.

## 페이지 구성

| 페이지 | 파일 | 상태 |
| --- | --- | --- |
| 메인 | `index.html` | ✅ 완료 |
| 회사 소개 | `about.html` | ✅ 완료 |
| 제품 소개 | `products.html` | ✅ 완료 |
| 문의하기 | `contact.html` | ⬜ 예정 |

## 폴더 구조

```
.
├── index.html      # 메인 페이지
├── about.html      # 회사 소개
├── products.html   # 제품 소개
├── images/         # 사진 (출처는 아래 '사진 출처' 참고)
├── css/
│   └── style.css   # 공통 스타일 (색상 변수, 레이아웃, 반응형)
└── js/
    ├── main.js     # 공통 스크립트 (모바일 메뉴, 스크롤 애니메이션)
    └── products.js # 제품 데이터, 필터, 상세 모달
```

## 디자인 방향

- 미니멀 레이아웃과 뉴트럴 톤에 딥 그린 포인트 컬러
- 벤토 그리드로 제품 특징 소개
- 스크롤 등장 애니메이션 (움직임 줄이기 설정 존중)
- 다크 모드, 모바일 반응형 지원

## 사진 출처

모든 사진은 [Unsplash](https://unsplash.com)의 무료 사진입니다. [Unsplash 라이선스](https://unsplash.com/license)에 따라 상업적 용도를 포함해 무료로 사용할 수 있습니다.
SEDIO는 가상의 브랜드이며, 사진 속 의자는 실제 SEDIO 제품이 아닙니다.

| 파일 | 사용 위치 | 원본 |
| --- | --- | --- |
| `images/hero.jpg` | 메인 첫 화면 | [unsplash.com/photos/TIOGOV5ZQzA](https://unsplash.com/photos/TIOGOV5ZQzA) |
| `images/pro.jpg` | SEDIO Pro | [unsplash.com/photos/7mfNpV5eJH0](https://unsplash.com/photos/7mfNpV5eJH0) |
| `images/air.jpg` | SEDIO Air | [unsplash.com/photos/144LTaRYmo8](https://unsplash.com/photos/144LTaRYmo8) |
| `images/lite.jpg` | SEDIO Lite | [unsplash.com/photos/3d4sSUChunA](https://unsplash.com/photos/3d4sSUChunA) |
| `images/executive.jpg` | SEDIO Executive | [unsplash.com/photos/Pvse_0mSm6Y](https://unsplash.com/photos/Pvse_0mSm6Y) |
| `images/meet.jpg` | SEDIO Meet | [unsplash.com/photos/3neSwyntbQ8](https://unsplash.com/photos/3neSwyntbQ8) |
| `images/stool.jpg` | SEDIO Perch | [unsplash.com/photos/82RA0IXM7LM](https://unsplash.com/photos/82RA0IXM7LM) |
| `images/workshop.jpg` | 회사 소개 스토리 | [unsplash.com/photos/96-ZnaO4NfI](https://unsplash.com/photos/96-ZnaO4NfI) |

## 로컬에서 보기

`index.html`을 브라우저로 열면 됩니다.

## 진행 로그

- [x] Day 1: 프로젝트 세팅, 공통 스타일, 메인 페이지
- [x] Day 2: 회사 소개 페이지 (스토리, 핵심 가치, 연혁, 쇼룸 안내)
- [x] Day 3: 제품 소개 페이지 (데이터 기반 렌더링, 카테고리 필터, 상세 모달, 비교표)
- [ ] Day 4: 문의하기 페이지 (폼 + 유효성 검사)
- [ ] Day 5: GitHub Pages 배포
