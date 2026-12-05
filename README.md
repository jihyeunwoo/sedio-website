# SEDIO — 공공기관·학교 납품 사무용 의자 회사 홈페이지

전북 전주에 공장을 둔 가상의 의자 제조사 **SEDIO**의 회사 홈페이지입니다.
관공서, 학교, 공공기관에 의자를 납품하는 회사라는 설정으로, 기관 구매 담당자가 읽기 좋게 구성했습니다.
HTML, CSS, JavaScript만으로 만들고 GitHub Pages로 배포하는 것을 목표로 합니다.

## 페이지 구성

| 페이지 | 파일 | 주요 내용 |
| --- | --- | --- |
| 메인 | `index.html` | 첫 화면, 납품 실적, 납품 분야, 납품 절차, 대표 제품 |
| 회사 소개 | `about.html` | 브랜드 스토리, 핵심 가치, 연혁, 본사·공장 안내 |
| 제품 소개 | `products.html` | 제품 6종, 카테고리 필터, 상세 모달, 비교표 |
| 문의하기 | `contact.html` | 견적 요청·방문 예약·A/S 접수 폼, 자주 묻는 질문 |
| 404 | `404.html` | 없는 주소로 들어왔을 때 보여주는 안내 페이지 |

## 디자인 방향: "제품 규격서"

구매 담당자가 보는 제품 규격서의 정돈된 느낌을 가져오되, 가구 브랜드처럼 차분하고 세련되게 표현했습니다. 치수와 규격은 제품 상세 화면에서 보여줍니다.

- **첫 화면**: 의자가 줄지어 놓인 사무 공간 사진 한 장이 화면을 가득 채우고, 제목은 왼쪽 아래에 둡니다. 사진 전체를 어둡게 덮지 않고 글자가 놓이는 왼쪽 아래만 그라데이션으로 살짝 어둡게 해서 사진이 밝게 살아 있습니다.
- **색상**: 회백색 종이(`#f3f4f2`)와 잉크(`#15191d`)가 중심. 남청색(`#2a4a86`)은 모델 코드, 링크, 포커스 표시 같은 디테일에만 씁니다. 어두운 색은 공장 사진, 마무리 패널, 푸터에만 씁니다.
- **글꼴**: IBM Plex Sans KR. 큰 제목일수록 가볍게(500), 큰 숫자는 더 가볍게(300) 써서 여유 있는 인상을 줍니다.
- **선과 모양**: 선은 1px로 가늘게, 버튼은 잉크색 알약 모양, 사진은 둥근 모서리. 상자 테두리와 무거운 그림자는 쓰지 않습니다.
- **움직임**: 첫 화면 사진이 살짝 멀어지며 자리 잡고 제목이 떠오르는 장면과, 납품 분야 막대가 숫자만큼 자라는 장면 두 가지뿐입니다. 움직임 줄이기 설정을 켜면 둘 다 멈춥니다.
- **문구**: 핵심 행동은 어디서나 "견적 요청"으로 같은 이름을 씁니다.

## 폴더 구조

```
.
├── index.html      # 메인
├── about.html      # 회사 소개
├── products.html   # 제품 소개
├── contact.html    # 기관 견적 문의
├── 404.html        # 없는 주소 안내 (GitHub Pages가 자동으로 사용)
├── images/         # 사진 (출처는 아래 '사진 출처' 참고)
├── css/
│   └── style.css   # 공통 스타일 (색상 변수, 레이아웃, 반응형, 다크 모드)
└── js/
    ├── layout.js   # 공통 헤더·푸터 (모든 페이지가 이 파일 하나를 씀)
    ├── main.js     # 공통: 모바일 메뉴, 현재 메뉴 표시, 라이트/다크 전환
    ├── products.js # 제품 데이터, 필터, 상세 모달
    └── contact.js  # 문의 폼 입력값 검사, 제품 미리 선택
```

## 주요 기능

- 라이트 모드 기본, 화면 오른쪽 아래 버튼으로 다크 모드 전환 (선택 기억)
- 제품 데이터를 배열 하나로 관리 → 카드, 필터, 상세 모달에 자동 반영
- `products.html#pro`처럼 주소로 제품 상세 바로 열기
- 문의 폼 하나로 3가지 유형 접수: 고른 유형에 맞는 입력 항목만 보여주고 검사
- 직접 만든 오류 메시지, 연락처 자동 하이픈, 글자 수 표시, 방문일 월요일(휴무) 선택 막기
- `contact.html?type=visit`, `?type=quote&product=pro`처럼 주소로 유형·제품 미리 선택
  (회사 소개의 "방문 예약하기", 제품 상세의 "이 제품 견적 요청하기" 버튼이 이 방식으로 연결)
- 모바일 반응형, 키보드 포커스 표시, 움직임 줄이기 설정 존중

### 문의 폼 전송에 대해

GitHub Pages는 서버가 없어서 폼 내용을 직접 받을 수 없습니다.
지금은 `js/contact.js`의 `FORM_ENDPOINT`가 비어 있어 **데모 모드**(접수 완료 화면만 표시)로 동작합니다.
[Formspree](https://formspree.io) 같은 폼 서비스에서 주소를 받아 `FORM_ENDPOINT`에 넣으면 실제 메일로 받을 수 있습니다.

### 헤더와 푸터 고치기

메뉴, 연락처, 회사 정보는 `js/layout.js` 한 파일에만 있습니다. 각 HTML에는 아래 두 태그만 있고, 이 파일이 페이지를 읽는 순간 실제 헤더와 푸터로 바꿔 넣습니다(커스텀 엘리먼트).

```html
<site-header></site-header>
<site-footer></site-footer>
```

## 사진 출처

모든 사진은 [Unsplash](https://unsplash.com)의 무료 사진입니다. [Unsplash 라이선스](https://unsplash.com/license)에 따라 상업적 용도를 포함해 무료로 사용할 수 있습니다.
SEDIO는 가상의 브랜드이며, 사진 속 의자는 실제 SEDIO 제품이 아닙니다.

| 파일 | 사용 위치 | 원본 |
| --- | --- | --- |
| `images/office.jpg` | 메인 첫 화면 | [unsplash.com/photos/kmIKEGO7Vl4](https://unsplash.com/photos/kmIKEGO7Vl4) |
| `images/pro.jpg` | SEDIO Pro | [unsplash.com/photos/7mfNpV5eJH0](https://unsplash.com/photos/7mfNpV5eJH0) |
| `images/air.jpg` | SEDIO Air | [unsplash.com/photos/144LTaRYmo8](https://unsplash.com/photos/144LTaRYmo8) |
| `images/lite.jpg` | SEDIO Lite | [unsplash.com/photos/3d4sSUChunA](https://unsplash.com/photos/3d4sSUChunA) |
| `images/executive.jpg` | SEDIO Executive | [unsplash.com/photos/znrDHyqHpSI](https://unsplash.com/photos/znrDHyqHpSI) |
| `images/meet.jpg` | SEDIO Meet | [unsplash.com/photos/3neSwyntbQ8](https://unsplash.com/photos/3neSwyntbQ8) |
| `images/stool.jpg` | SEDIO Perch | [unsplash.com/photos/82RA0IXM7LM](https://unsplash.com/photos/82RA0IXM7LM) |
| `images/workshop.jpg` | 회사 소개 스토리 | [unsplash.com/photos/96-ZnaO4NfI](https://unsplash.com/photos/96-ZnaO4NfI) |

## 캐시 갱신 (중요)

GitHub Pages는 브라우저에게 파일을 10분 동안 다시 쓰라고 알려줍니다. 그래서 CSS나 JS를 고친 뒤 바로 접속하면 **예전 파일이 섞여** 화면이 깨져 보일 수 있습니다.
이를 막기 위해 모든 페이지에서 CSS와 JS 주소 뒤에 버전을 붙였습니다.

```html
<link rel="stylesheet" href="css/style.css?v=20261203">
```

CSS나 JS를 수정해서 배포할 때는 이 숫자를 **그날 날짜로 바꿔 주세요** (모든 HTML 파일). 주소가 바뀌면 브라우저가 새 파일로 받아옵니다.

## 로컬에서 보기

`index.html`을 브라우저로 열면 됩니다.

## 진행 로그

- [x] Day 1: 프로젝트 세팅, 공통 스타일, 메인 페이지
- [x] Day 2: 회사 소개 페이지
- [x] Day 3: 제품 소개 페이지, 사진 적용, 다크 모드 전환, 공공 납품 회사로 콘텐츠 개편
- [x] Day 4: 기관 견적 문의 페이지

## 앞으로 다듬을 것

전체 페이지는 완성했고, 이제부터는 매일 조금씩 개선합니다.

- [x] GitHub Pages 배포 → https://jihyeunwoo.github.io/sedio-website/
- [ ] Formspree 연결로 문의 폼 실제 전송
- [ ] 회사 소개의 지도 자리에 실제 지도 넣기
- [x] Executive 모델에 어울리는 하이백 가죽 의자 사진으로 교체
- [x] 헤더·푸터 중복 코드 정리 (`js/layout.js` 한 곳에서 관리)
- [ ] 파비콘과 SNS 공유 미리보기(Open Graph) 이미지
- [ ] 이미지 WebP 변환으로 로딩 속도 개선
- [ ] 접근성 점검 (Lighthouse 점수 확인)
- [x] 404 페이지
