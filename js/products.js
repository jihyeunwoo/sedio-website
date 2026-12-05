// =========================================================
// 제품 페이지 스크립트
// - 제품 데이터를 배열로 관리하고, 화면에 카드로 그려줍니다.
// - 카테고리 필터, 상세 모달, 주소 #해시로 바로 열기 기능
// =========================================================

// ---------- 1. 제품 사진 ----------
// 사진 파일 이름은 제품 id와 같게 맞춤 (images/pro.jpg, images/air.jpg ...)
// imageFocus가 있으면 정사각형으로 잘릴 때 그 위치를 중심으로 보여줌 (예: '78% 60%')
function chairImage(p) {
  const focus = p.imageFocus ? ` style="object-position: ${p.imageFocus}"` : '';
  return `<img src="images/${p.id}.jpg" alt="${p.imageAlt || p.name}" loading="lazy"${focus}>`;
}

// ---------- 2. 제품 데이터 ----------
// 제품을 추가하거나 고칠 때는 이 배열만 수정하면 됩니다.
const CATEGORY_LABELS = {
  mesh: '메쉬',
  cushion: '쿠션',
  meeting: '회의·라운지',
};

const PRODUCTS = [
  {
    id: 'pro',
    code: 'SP-100', // 규격서에 쓰는 모델 코드
    name: 'SEDIO Pro',
    tag: 'PREMIUM',
    category: 'mesh',
    price: 890000,
    summary: '헤드레스트와 요추 지지대를 갖춘 플래그십 모델',
    description: '하루 10시간 이상 앉아 일하는 사람을 위해 만든 SEDIO의 대표 모델입니다. 등받이가 척추 곡선을 따라 움직여 어떤 자세에서도 허리를 받쳐줍니다.',
    features: ['자동 요추 지지 시스템', '4D 팔걸이', '3단 각도 조절 헤드레스트', '좌판 깊이 조절'],
    specs: { 크기: 'W 680 × D 650 × H 1180–1280 mm', 무게: '24 kg', 소재: '고탄성 엘라스토머 메쉬, 알루미늄 베이스', 보증: '프레임 10년, 부품 3년', '추천 공간': '민원실, 관리자 사무실' },
  },
  {
    id: 'air',
    code: 'SA-200', // 규격서에 쓰는 모델 코드
    name: 'SEDIO Air',
    tag: 'BEST',
    category: 'mesh',
    price: 540000,
    summary: '가볍고 시원한 전면 메쉬, 가장 많이 팔린 모델',
    description: '등받이와 좌판 모두 메쉬로 만들어 여름에도 땀이 차지 않습니다. 가벼운 무게 덕분에 자리 이동이 잦은 사무실에서 특히 인기가 많습니다.',
    features: ['전면 통기성 메쉬', '3D 팔걸이', '틸팅 잠금 4단계'],
    specs: { 크기: 'W 650 × D 620 × H 1000–1100 mm', 무게: '16 kg', 소재: '나일론 메쉬, 강화 나일론 베이스', 보증: '프레임 10년, 부품 2년', '추천 공간': '행정 사무실, 교무실' },
  },
  {
    id: 'lite',
    code: 'SL-300', // 규격서에 쓰는 모델 코드
    name: 'SEDIO Lite',
    tag: 'ESSENTIAL',
    category: 'cushion',
    price: 290000,
    summary: '합리적인 가격에 필요한 기능만 담은 입문 모델',
    description: '꼭 필요한 기능만 남겨 가격을 낮췄습니다. 학생, 재택근무자, 첫 사무용 의자를 찾는 분께 추천합니다.',
    features: ['고밀도 몰드 폼 좌판', '높이 조절 팔걸이', '틸팅 잠금 1단계'],
    specs: { 크기: 'W 620 × D 600 × H 950–1050 mm', 무게: '13 kg', 소재: '패브릭, 몰드 폼', 보증: '프레임 5년, 부품 1년', '추천 공간': '도서관, 컴퓨터실, 열람실' },
  },
  {
    id: 'executive',
    code: 'SE-400', // 규격서에 쓰는 모델 코드
    name: 'SEDIO Executive',
    imageFocus: '80% 62%', // 가로 사진이라 오른쪽 앞 의자가 가운데 오도록
    imageAlt: '원목 회의 테이블을 따라 놓인 갈색 가죽 하이백 의자',
    tag: 'NEW',
    category: 'cushion',
    price: 1290000,
    summary: '천연 가죽과 하이백 디자인의 임원용 모델',
    description: '머리부터 허리까지 한 번에 감싸는 하이백 디자인입니다. 천연 가죽과 두꺼운 쿠션으로 편안함과 품격을 함께 갖췄습니다.',
    features: ['하이백 일체형 등받이', '천연 소가죽 마감', '싱크로 틸팅', '4D 팔걸이'],
    specs: { 크기: 'W 700 × D 700 × H 1250–1350 mm', 무게: '28 kg', 소재: '천연 소가죽, 알루미늄 베이스', 보증: '프레임 10년, 부품 3년', '추천 공간': '기관장실, 귀빈 응접실' },
  },
  {
    id: 'meet',
    code: 'SM-500', // 규격서에 쓰는 모델 코드
    name: 'SEDIO Meet',
    tag: 'MEETING',
    category: 'meeting',
    price: 230000,
    summary: '회의실과 라운지를 위한 4각 다리 의자',
    description: '바퀴 대신 4개의 다리를 달아 회의실, 세미나실, 라운지에 잘 어울립니다. 최대 8개까지 겹쳐서 보관할 수 있습니다.',
    features: ['최대 8개 스태킹', '팔걸이 일체형', '바닥 긁힘 방지 패드'],
    specs: { 크기: 'W 560 × D 540 × H 820 mm', 무게: '7 kg', 소재: 'PP 쉘, 스틸 프레임', 보증: '프레임 5년', '추천 공간': '회의실, 강당, 교육장' },
  },
  {
    id: 'stool',
    code: 'SS-600', // 규격서에 쓰는 모델 코드
    name: 'SEDIO Perch',
    tag: 'MEETING',
    category: 'meeting',
    price: 160000,
    summary: '스탠딩 데스크와 짝을 이루는 높이 조절 스툴',
    description: '서서 일하다 잠깐 기대어 쉴 수 있는 스툴입니다. 좌판이 살짝 흔들려 앉아 있는 동안에도 자세를 자주 바꾸게 도와줍니다.',
    features: ['360도 흔들림 좌판', '가스 실린더 높이 조절', '컴팩트한 크기'],
    specs: { 크기: 'Ø 380 × H 560–780 mm', 무게: '6 kg', 소재: '몰드 폼, 스틸 베이스', 보증: '프레임 5년', '추천 공간': '민원 안내 데스크, 스탠딩 업무 공간' },
  },
];

// ---------- 3. 화면 요소 ----------
const grid = document.getElementById('product-grid');
const countText = document.getElementById('result-count');
const filterButtons = document.querySelectorAll('.filter-btn');
const modal = document.getElementById('product-modal');
const modalContent = document.getElementById('modal-content');

const formatPrice = (won) => `${won.toLocaleString('ko-KR')}원`;

// ---------- 4. 카드 그리기 ----------
function renderCards() {
  grid.innerHTML = PRODUCTS.map((p) => `
    <button type="button" class="product-card" data-id="${p.id}" data-category="${p.category}">
      <div class="product-thumb photo">${chairImage(p)}</div>
      <div class="product-info">
        <span class="model-code">${p.code}</span>
        <h3>${p.name}</h3>
        <p>${p.summary}</p>
        <dl class="product-meta">
          <dt>크기</dt><dd>${p.specs.크기}</dd>
          <dt>가격</dt><dd>${formatPrice(p.price)}부터</dd>
        </dl>
      </div>
    </button>
  `).join('');
}

// ---------- 5. 카테고리 필터 ----------
function applyFilter(category) {
  let visible = 0;

  grid.querySelectorAll('.product-card').forEach((card) => {
    const match = category === 'all' || card.dataset.category === category;
    card.hidden = !match;
    if (match) visible += 1;
  });

  filterButtons.forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.filter === category));
  });

  countText.textContent = `제품 ${visible}개`;
}

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
});

// ---------- 6. 상세 모달 ----------
function openModal(id) {
  const p = PRODUCTS.find((item) => item.id === id);
  if (!p) return;

  const specs = Object.entries(p.specs)
    .map(([key, value]) => `<dt>${key}</dt><dd>${value}</dd>`)
    .join('');

  modalContent.innerHTML = `
    <div class="modal-visual photo">${chairImage(p)}</div>
    <div class="modal-content">
      <span class="model-code">${p.code} / ${CATEGORY_LABELS[p.category]}</span>
      <h2 id="modal-title">${p.name}</h2>
      <p>${p.description}</p>
      <ul class="feature-list">${p.features.map((f) => `<li>${f}</li>`).join('')}</ul>
      <dl class="spec-list">${specs}<dt>가격</dt><dd>${formatPrice(p.price)}부터</dd><dt>조달</dt><dd>나라장터 종합쇼핑몰 구매 가능</dd></dl>
      <a href="contact.html?type=quote&product=${p.id}" class="btn btn-primary">이 제품 견적 요청하기</a>
    </div>
  `;

  modal.showModal();
  history.replaceState(null, '', `#${p.id}`); // 주소에 #pro 처럼 남겨서 공유 가능
}

function closeModal() {
  modal.close();
}

// 모달이 닫힐 때(ESC 포함) 주소의 #해시 제거
modal.addEventListener('close', () => {
  history.replaceState(null, '', location.pathname);
});

// 카드 클릭 → 모달 열기 (이벤트 위임: 부모 하나에만 리스너를 등록)
grid.addEventListener('click', (e) => {
  const card = e.target.closest('.product-card');
  if (card) openModal(card.dataset.id);
});

document.querySelector('.modal-close').addEventListener('click', closeModal);

// 모달 바깥(배경) 클릭 시 닫기
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

// ---------- 7. 시작 ----------
renderCards();
applyFilter('all');

// products.html#air 처럼 들어오면 해당 제품을 바로 열기
function openFromHash() {
  if (location.hash && !modal.open) {
    openModal(location.hash.slice(1));
  }
}

openFromHash();
window.addEventListener('hashchange', openFromHash);
