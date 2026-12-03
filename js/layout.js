// =========================================================
// 공통 헤더·푸터 (모든 페이지가 이 파일 하나를 함께 씀)
//
// 사용법: HTML에 아래 두 태그만 두면 이 파일이 실제 헤더/푸터로 바꿔 줍니다.
//   <site-header></site-header>
//   <site-footer></site-footer>
//
// - 이 파일은 각 페이지의 <head>에서 불러옵니다 (defer 없이).
//   그래서 브라우저가 <site-header> 태그를 읽는 순간 바로 바뀌어
//   헤더가 늦게 나타나며 화면이 깜빡이는 일이 없습니다.
// - 메뉴를 추가하거나 연락처를 바꿀 때는 이 파일만 고치면 됩니다.
// =========================================================

const SITE_HEADER = `
  <header class="site-header">
    <div class="container">
      <a href="index.html" class="logo">SEDIO</a>
  
      <button class="nav-toggle" aria-label="메뉴 열기" aria-expanded="false" aria-controls="site-nav">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <path d="M4 7h16M4 12h16M4 17h16"/>
        </svg>
      </button>
  
      <nav class="nav" id="site-nav">
        <ul class="nav-list">
          <li><a href="about.html">회사 소개</a></li>
          <li><a href="products.html">제품</a></li>
          <li><a href="contact.html">문의하기</a></li>
        </ul>
        <a href="contact.html?type=quote" class="btn btn-dark btn-sm header-cta">견적 요청</a>
      </nav>
    </div>
  </header>
`;

const SITE_FOOTER = `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="index.html" class="logo">SEDIO</a>
          <p>공공기관과 학교의 의자를<br>전주에서 직접 만듭니다.</p>
        </div>
  
        <div>
          <h2 class="footer-title">회사 정보</h2>
          <dl class="footer-info">
            <dt>상호</dt><dd>주식회사 세디오</dd>
            <dt>사업자등록번호</dt><dd>000-00-00000</dd>
            <dt>주소</dt><dd>전북특별자치도 전주시 덕진구 팔복로 00</dd>
          </dl>
        </div>
  
        <div>
          <h2 class="footer-title">고객 지원</h2>
          <a href="tel:063-000-0000" class="footer-tel">063-000-0000</a>
          <p>평일 09:00 – 18:00<br>hello@sedio.example</p>
        </div>
  
        <div>
          <h2 class="footer-title">바로가기</h2>
          <ul class="footer-links">
            <li><a href="about.html">회사 소개</a></li>
            <li><a href="products.html">제품</a></li>
            <li><a href="contact.html?type=quote">견적 요청</a></li>
            <li><a href="contact.html?type=visit">방문 예약</a></li>
            <li><a href="contact.html?type=as">A/S 접수</a></li>
          </ul>
        </div>
      </div>
  
      <p class="footer-bottom">&copy; <span id="year"></span> SEDIO. 포트폴리오용으로 만든 가상 기업의 홈페이지입니다.</p>
    </div>
  </footer>
`;

// 커스텀 엘리먼트: <site-header>가 화면에 붙는 순간(connectedCallback)
// 자기 자신을 진짜 <header>로 바꿔 끼웁니다. (감싸는 태그가 남지 않아
// position: sticky 같은 기존 CSS가 그대로 동작)
class SiteHeader extends HTMLElement {
  connectedCallback() {
    this.outerHTML = SITE_HEADER;
  }
}

class SiteFooter extends HTMLElement {
  connectedCallback() {
    this.outerHTML = SITE_FOOTER;
  }
}

customElements.define("site-header", SiteHeader);
customElements.define("site-footer", SiteFooter);
