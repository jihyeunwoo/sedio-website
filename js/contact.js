// =========================================================
// 견적 문의 폼 스크립트
// - 입력값 검사 (직접 만든 오류 메시지)
// - 연락처 자동 하이픈, 글자 수 세기
// - contact.html?product=pro 로 들어오면 제품 미리 선택
// =========================================================

// 폼을 실제로 보낼 주소.
// 비워두면 "데모 모드"로 동작해서 전송 없이 접수 완료 화면만 보여줍니다.
// GitHub Pages는 서버가 없으므로, 실제로 받으려면 Formspree 같은 폼 서비스 주소를 넣으세요.
// 예: const FORM_ENDPOINT = 'https://formspree.io/f/xxxxxxx';
const FORM_ENDPOINT = '';

const form = document.getElementById('quote-form');
const successBox = document.getElementById('form-success');
const submitButton = form.querySelector('button[type="submit"]');

// ---------- 1. 오류 메시지 ----------
// 브라우저가 알려주는 오류 종류(validity)에 맞춰 한국어 메시지를 고릅니다.
const MESSAGES = {
  orgType: { valueMissing: '기관 유형을 선택해 주세요.' },
  orgName: { valueMissing: '기관명을 입력해 주세요.' },
  name: { valueMissing: '담당자명을 입력해 주세요.' },
  phone: {
    valueMissing: '연락처를 입력해 주세요.',
    patternMismatch: '063-000-0000 형식으로 입력해 주세요.',
  },
  email: {
    valueMissing: '견적서를 받을 이메일을 입력해 주세요.',
    typeMismatch: '이메일 형식이 올바르지 않습니다.',
  },
  quantity: {
    valueMissing: '필요 수량을 입력해 주세요.',
    rangeUnderflow: '1개 이상 입력해 주세요.',
    rangeOverflow: '10,000개 이하로 입력해 주세요. 대량 구매는 전화로 문의해 주세요.',
    stepMismatch: '정수로 입력해 주세요.',
    badInput: '숫자만 입력해 주세요.',
  },
  deliveryDate: { rangeUnderflow: '오늘 이후 날짜를 선택해 주세요.' },
  agree: { valueMissing: '개인정보 수집·이용에 동의해 주세요.' },
};

function getErrorMessage(input) {
  const messages = MESSAGES[input.name] || {};
  for (const key in input.validity) {
    if (key !== 'valid' && input.validity[key]) {
      return messages[key] || input.validationMessage;
    }
  }
  return '';
}

// 한 필드 검사 → 오류 표시. 통과하면 true
function validateField(input) {
  const message = getErrorMessage(input);
  const errorEl = form.querySelector(`[data-error-for="${input.name}"]`);

  if (errorEl) errorEl.textContent = message;

  // 라디오 버튼은 같은 이름끼리 묶어서 표시
  const targets = input.type === 'radio' ? form.querySelectorAll(`[name="${input.name}"]`) : [input];
  targets.forEach((el) => {
    if (message) {
      el.setAttribute('aria-invalid', 'true');
    } else {
      el.removeAttribute('aria-invalid');
    }
  });

  return !message;
}

// 검사 대상: required, pattern, min/max 가 있는 필드
const fieldsToCheck = [...form.elements].filter(
  (el) => el.willValidate && (el.required || el.pattern || el.min || el.max)
);

// 입력칸을 벗어날 때 검사, 이미 오류가 있으면 입력할 때마다 다시 검사
fieldsToCheck.forEach((el) => {
  el.addEventListener('blur', () => validateField(el));
  el.addEventListener('input', () => {
    if (el.getAttribute('aria-invalid') === 'true') validateField(el);
  });
  el.addEventListener('change', () => {
    if (el.type === 'radio' || el.type === 'checkbox') validateField(el);
  });
});

// ---------- 2. 연락처 자동 하이픈 ----------
// 0631234567 → 063-123-4567, 01012345678 → 010-1234-5678, 0212345678 → 02-1234-5678
const phoneInput = document.getElementById('phone');

function formatPhone(value) {
  const digits = value.replace(/\D/g, '').slice(0, 11);

  if (digits.startsWith('02')) {
    if (digits.length <= 2) return digits;
    if (digits.length <= 5) return `${digits.slice(0, 2)}-${digits.slice(2)}`;
    if (digits.length <= 9) return `${digits.slice(0, 2)}-${digits.slice(2, 5)}-${digits.slice(5)}`;
    return `${digits.slice(0, 2)}-${digits.slice(2, 6)}-${digits.slice(6, 10)}`;
  }

  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  if (digits.length <= 10) return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
}

phoneInput.addEventListener('input', () => {
  phoneInput.value = formatPhone(phoneInput.value);
});

// ---------- 3. 글자 수 세기 ----------
const message = document.getElementById('message');
const charCount = document.getElementById('char-count');

message.addEventListener('input', () => {
  charCount.textContent = `${message.value.length} / ${message.maxLength}`;
});

// ---------- 4. 납품 희망일: 오늘 이전 날짜 선택 막기 ----------
const dateInput = document.getElementById('deliveryDate');
const today = new Date();
// toISOString()은 UTC 기준이라 한국 시간 새벽에 날짜가 하루 밀릴 수 있어 직접 만듦
dateInput.min = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, '0'),
  String(today.getDate()).padStart(2, '0'),
].join('-');

// ---------- 5. ?product=pro 로 들어오면 제품 미리 선택 ----------
const params = new URLSearchParams(location.search);
const preselected = params.get('product');

if (preselected) {
  const box = form.querySelector(`input[name="products"][value="${CSS.escape(preselected)}"]`);
  if (box) box.checked = true;
}

// ---------- 6. 제출 ----------
form.addEventListener('submit', async (e) => {
  e.preventDefault(); // 페이지 새로고침 막기

  // 모든 필드 검사 → 첫 번째 오류 칸으로 이동
  const invalid = fieldsToCheck.filter((el) => !validateField(el));
  if (invalid.length > 0) {
    invalid[0].focus();
    return;
  }

  const data = new FormData(form);
  submitButton.disabled = true;
  submitButton.textContent = '보내는 중...';

  try {
    if (FORM_ENDPOINT) {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
    } else {
      // 데모 모드: 실제 전송 없이 잠깐 기다린 뒤 성공 처리
      await new Promise((resolve) => setTimeout(resolve, 600));
    }

    showSuccess(data);
  } catch (err) {
    alert('전송에 실패했습니다. 잠시 후 다시 시도하시거나 063-000-0000으로 연락해 주세요.');
    submitButton.disabled = false;
    submitButton.textContent = '견적 문의 보내기';
  }
});

function showSuccess(data) {
  // 사용자가 입력한 값은 textContent로 넣어야 HTML로 해석되지 않아 안전함
  document.getElementById('success-detail').textContent =
    `${data.get('orgName')} · ${Number(data.get('quantity')).toLocaleString('ko-KR')}개 견적 문의`;

  form.hidden = true;
  successBox.hidden = false;
  successBox.focus();
  successBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
}
