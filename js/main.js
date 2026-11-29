// =========================================================
// SEDIO 공통 스크립트 (모든 페이지에서 사용)
// =========================================================

// 1. 스크롤하면 헤더 아래에 구분선 표시
const header = document.querySelector('.site-header');

function updateHeader() {
  header.classList.toggle('is-scrolled', window.scrollY > 8);
}

window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

// 2. 모바일 메뉴 열기/닫기
const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');

navToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
  navToggle.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
});

// 3. 현재 페이지 메뉴 강조
const currentPage = location.pathname.split('/').pop() || 'index.html';

document.querySelectorAll('.nav-list a').forEach((link) => {
  if (link.getAttribute('href') === currentPage) {
    link.setAttribute('aria-current', 'page');
  }
});

// 4. 납품 분야 막대: 화면에 보이면 길이만큼 자라나게
//    (장식이 아니라 숫자 비교를 보여주는 움직임이라 이것만 남김)
const sectorLists = document.querySelectorAll('.sector-list');

if ('IntersectionObserver' in window && sectorLists.length > 0) {
  const barObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-drawn');
          barObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  sectorLists.forEach((list) => {
    list.classList.add('will-draw'); // JS가 동작할 때만 0에서 시작 (JS가 없으면 막대가 그대로 보임)
    barObserver.observe(list);
  });
}

// 5. 푸터 연도 자동 표시
document.getElementById('year').textContent = new Date().getFullYear();

// 6. 라이트/다크 전환 버튼
//    - 기본은 라이트, 선택한 테마는 localStorage에 저장해서 다른 페이지에서도 유지
//    - 첫 화면 깜빡임을 막는 코드는 각 HTML의 <head>에 따로 있음
const root = document.documentElement;

const themeButton = document.createElement('button');
themeButton.type = 'button';
themeButton.className = 'theme-toggle';
themeButton.innerHTML = `
  <svg class="icon-moon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>
  </svg>
  <svg class="icon-sun" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4"/>
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>
  </svg>
`;
document.body.appendChild(themeButton);

function updateThemeLabel() {
  const isDark = root.dataset.theme === 'dark';
  themeButton.setAttribute('aria-label', isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
  themeButton.title = themeButton.getAttribute('aria-label');
}

themeButton.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';

  if (next === 'dark') {
    root.dataset.theme = 'dark';
  } else {
    delete root.dataset.theme;
  }

  // 시크릿 모드 등에서 저장이 막혀도 전환 자체는 되도록 try/catch
  try {
    localStorage.setItem('theme', next);
  } catch (e) {
    /* 저장 실패는 무시 */
  }

  updateThemeLabel();
});

updateThemeLabel();
