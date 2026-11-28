// =========================================================
// 제품 페이지 스크립트
// - 제품 데이터를 배열로 관리하고, 화면에 카드로 그려줍니다.
// - 카테고리 필터, 상세 모달, 주소 #해시로 바로 열기 기능
// =========================================================

// ---------- 1. 의자 일러스트 (임시, 나중에 사진으로 교체) ----------
const BASE = 'M40 132h120M100 140v44M100 184l-50 22M100 184l50 22M100 184v28';

const ICONS = {
  pro: `<rect x="50" y="10" width="100" height="115" rx="26"/><path d="${BASE}"/>`,
  air: `<rect x="58" y="30" width="84" height="92" rx="20"/><path d="M70 52h60M70 74h60M70 96h60"/><path d="${BASE}"/>`,
  lite: `<rect x="62" y="50" width="76" height="72" rx="18"/><path d="${BASE}"/>`,
  executive: `<rect x="54" y="4" width="92" height="122" rx="30"/><path d="M74 4v122M126 4v122"/><path d="${BASE}"/>`,
  meet: `<rect x="62" y="40" width="76" height="80" rx="18"/><path d="M40 132h120M56 132l-12 90M144 132l12 90M64 180h72"/>`,
  stool: `<ellipse cx="100" cy="120" rx="52" ry="14"/><path d="M100 134v50M100 184l-50 22M100 184l50 22M100 184v28"/>`,
};

function chairSvg(icon) {
  return `<svg viewBox="0 0 200 240" fill="none" stroke="currentColor" stroke-width="7"
    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[icon]}</svg>`;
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
    name: 'SEDIO Pro',
    tag: 'PREMIUM',
    category: 'mesh',
    price: 890000,
    summary: '헤드레스트와 요추 지지대를 갖춘 플래그십 모델',
    description: '하루 10시간 이상 앉아 일하는 사람을 위해 만든 SEDIO의 대표 모델입니다. 등받이가 척추 곡선을 따라 움직여 어떤 자세에서도 허리를 받쳐줍니다.',
    features: ['자동 요추 지지 시스템', '4D 팔걸이', '3단 각도 조절 헤드레스트', '좌판 깊이 조절'],
    specs: { 크기: 'W 680 × D 650 × H 1180–1280 mm', 무게: '24 kg', 소재: '고탄성 엘라스토머 메쉬, 알루미늄 베이스', 보증: '프레임 10년, 부품 3년' },
  },
  {
    id: 'air',
    name: 'SEDIO Air',
    tag: 'BEST',
    category: 'mesh',
    price: 540000,
    summary: '가볍고 시원한 전면 메쉬, 가장 많이 팔린 모델',
    description: '등받이와 좌판 모두 메쉬로 만들어 여름에도 땀이 차지 않습니다. 가벼운 무게 덕분에 자리 이동이 잦은 사무실에서 특히 인기가 많습니다.',
    features: ['전면 통기성 메쉬', '3D 팔걸이', '틸팅 잠금 4단계'],
    specs: { 크기: 'W 650 × D 620 × H 1000–1100 mm', 무게: '16 kg', 소재: '나일론 메쉬, 강화 나일론 베이스', 보증: '프레임 10년, 부품 2년' },
  },
  {
    id: 'lite',
    name: 'SEDIO Lite',
    tag: 'ESSENTIAL',
    category: 'cushion',
    price: 290000,
    summary: '합리적인 가격에 필요한 기능만 담은 입문 모델',
    description: '꼭 필요한 기능만 남겨 가격을 낮췄습니다. 학생, 재택근무자, 첫 사무용 의자를 찾는 분께 추천합니다.',
    features: ['고밀도 몰드 폼 좌판', '높이 조절 팔걸이', '틸팅 잠금 1단계'],
    specs: { 크기: 'W 620 × D 600 × H 950–1050 mm', 무게: '13 kg', 소재: '패브릭, 몰드 폼', 보증: '프레임 5년, 부품 1년' },
  },
  {
    id: 'executive',
    name: 'SEDIO Executive',
    tag: 'NEW',
    category: 'cushion',
    price: 1290000,
    summary: '천연 가죽과 하이백 디자인의 임원용 모델',
    description: '머리부터 허리까지 한 번에 감싸는 하이백 디자인입니다. 천연 가죽과 두꺼운 쿠션으로 편안함과 품격을 함께 갖췄습니다.',
    features: ['하이백 일체형 등받이', '천연 소가죽 마감', '싱크로 틸팅', '4D 팔걸이'],
    specs: { 크기: 'W 700 × D 700 × H 1250–1350 mm', 무게: '28 kg', 소재: '천연 소가죽, 알루미늄 베이스', 보증: '프레임 10년, 부품 3년' },
  },
  {
    id: 'meet',
    name: 'SEDIO Meet',
    tag: 'MEETING',
    category: 'meeting',
    price: 230000,
    summary: '회의실과 라운지를 위한 4각 다리 의자',
    description: '바퀴 대신 4개의 다리를 달아 회의실, 세미나실, 라운지에 잘 어울립니다. 최대 8개까지 겹쳐서 보관할 수 있습니다.',
    features: ['최대 8개 스태킹', '팔걸이 일체형', '바닥 긁힘 방지 패드'],
    specs: { 크기: 'W 560 × D 540 × H 820 mm', 무게: '7 kg', 소재: 'PP 쉘, 스틸 프레임', 보증: '프레임 5년' },
  },
  {
    id: 'stool',
    name: 'SEDIO Perch',
    tag: 'MEETING',
    category: 'meeting',
    price: 160000,
    summary: '스탠딩 데스크와 짝을 이루는 높이 조절 스툴',
    description: '서서 일하다 잠깐 기대어 쉴 수 있는 스툴입니다. 좌판이 살짝 흔들려 앉아 있는 동안에도 자세를 자주 바꾸게 도와줍니다.',
    features: ['360도 흔들림 좌판', '가스 실린더 높이 조절', '컴팩트한 크기'],
    specs: { 크기: 'Ø 380 × H 560–780 mm', 무게: '6 kg', 소재: '몰드 폼, 스틸 베이스', 보증: '프레임 5년' },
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
    <button type="button" class="product-card reveal" data-id="${p.id}" data-category="${p.category}">
      <div class="product-thumb">${chairSvg(p.id)}</div>
      <div class="product-info">
        <span class="tag">${p.tag} · ${CATEGORY_LABELS[p.category]}</span>
        <h3>${p.name}</h3>
        <p>${p.summary}</p>
        <span class="price">${formatPrice(p.price)}~</span>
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
    <div class="modal-visual">${chairSvg(p.id)}</div>
    <div class="modal-content">
      <span class="eyebrow">${p.tag}</span>
      <h2 id="modal-title">${p.name}</h2>
      <p>${p.description}</p>
      <ul class="feature-list">${p.features.map((f) => `<li>${f}</li>`).join('')}</ul>
      <dl class="spec-list">${specs}<dt>가격</dt><dd>${formatPrice(p.price)}부터</dd></dl>
      <a href="contact.html?product=${p.id}" class="btn btn-primary">이 제품 문의하기</a>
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
