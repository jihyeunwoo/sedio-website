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

// 4. 화면에 들어온 요소를 부드럽게 등장시키기
const revealTargets = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target); // 한 번 나타나면 감시 중단
        }
      });
    },
    { threshold: 0.15 }
  );

  revealTargets.forEach((el) => observer.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add('is-visible'));
}

// 5. 푸터 연도 자동 표시
document.getElementById('year').textContent = new Date().getFullYear();
