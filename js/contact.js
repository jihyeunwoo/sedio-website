// =========================================================
// 문의 폼 스크립트
// - 문의 유형(견적/방문/샘플/A/S)에 따라 입력 항목 바꾸기
// - 입력값 검사 (직접 만든 오류 메시지)
// - 연락처 자동 하이픈, 글자 수 세기
// - contact.html?type=visit&product=pro 처럼 들어오면 미리 선택
// =========================================================

// 폼을 실제로 보낼 주소.
// 비워두면 "데모 모드"로 동작해서 전송 없이 접수 완료 화면만 보여줍니다.
// GitHub Pages는 서버가 없으므로, 실제로 받으려면 Formspree 같은 폼 서비스 주소를 넣으세요.
// 예: const FORM_ENDPOINT = 'https://formspree.io/f/xxxxxxx';
const FORM_ENDPOINT = '';

const form = document.getElementById('contact-form');
const successBox = document.getElementById('form-success');
const submitButton = document.getElementById('submit-button');
const messageBox = document.getElementById('message');

// ---------- 1. 문의 유형별 설정 ----------
const TYPES = {
  quote: {
    label: '견적 문의',
    title: '견적 문의가 접수되었습니다',
    button: '견적 문의 보내기',
    placeholder: '설치 장소, 예산, 기존 의자 수거 필요 여부 등을 적어주시면 더 정확한 견적을 드릴 수 있습니다.',
    next: '영업일 기준 1일 이내에 입력하신 이메일로 견적서를 보내드립니다.',
    summary: (d) => `${d.get('orgName')} · ${Number(d.get('quantity')).toLocaleString('ko-KR')}개 견적 문의`,
  },
  visit: {
    label: '방문 예약',
    title: '방문 예약 신청이 접수되었습니다',
    button: '방문 예약 신청하기',
    placeholder: '주차가 필요한 차량 수, 특별히 보고 싶은 제품이나 공정이 있으면 적어주세요.',
    next: '담당자가 일정을 확인한 뒤 전화로 예약 확정 연락을 드립니다.',
    summary: (d) => `${d.get('orgName')} · ${formatDate(d.get('visitDate'))} ${d.get('visitTime')} · ${d.get('visitors')}명 방문 예약`,
  },
  sample: {
    label: '샘플 체험',
    title: '샘플 체험 신청이 접수되었습니다',
    button: '샘플 체험 신청하기',
    placeholder: '샘플을 써볼 공간(예: 교무실, 민원실)과 사용 인원을 적어주세요.',
    next: '재고를 확인한 뒤 배송 일정을 이메일로 안내해 드립니다.',
    summary: (d) => `${d.get('orgName')} · ${productName(d.get('sampleProduct'))} ${d.get('samplePeriod')} 체험 신청`,
  },
  as: {
    label: 'A/S 접수',
    title: 'A/S 접수가 완료되었습니다',
    button: 'A/S 접수하기',
    placeholder: '증상을 자세히 적어주시고, 가능하면 사진은 hello@sedio.example 로 보내주세요.',
    next: '영업일 기준 1일 이내에 방문 일정을 전화로 안내해 드립니다.',
    summary: (d) => `${d.get('orgName')} · ${productName(d.get('asProduct'))} ${d.get('asCount')}개 A/S 접수`,
  },
};

const PRODUCT_NAMES = {
  pro: 'SEDIO Pro', air: 'SEDIO Air', lite: 'SEDIO Lite',
  executive: 'SEDIO Executive', meet: 'SEDIO Meet', stool: 'SEDIO Perch', unknown: '제품',
};
const productName = (id) => PRODUCT_NAMES[id] || id;

function formatDate(value) {
  const [y, m, d] = value.split('-').map(Number);
  const day = '일월화수목금토'[new Date(y, m - 1, d).getDay()];
  return `${m}월 ${d}일(${day})`;
}

// 유형 바꾸기: 해당 fieldset만 보이고, 나머지는 hidden + disabled
// (disabled된 칸은 검사에서도, 전송 데이터에서도 빠짐)
function setType(type) {
  if (!TYPES[type]) type = 'quote';

  form.querySelectorAll('fieldset[data-type]').forEach((fs) => {
    const active = fs.dataset.type === type;
    fs.hidden = !active;
    fs.disabled = !active;
    if (!active) clearErrors(fs);
  });

  form.querySelector(`input[name="inquiryType"][value="${type}"]`).checked = true;
  submitButton.textContent = TYPES[type].button;
  messageBox.placeholder = TYPES[type].placeholder;
}

function currentType() {
  return form.querySelector('input[name="inquiryType"]:checked').value;
}

form.querySelectorAll('input[name="inquiryType"]').forEach((radio) => {
  radio.addEventListener('change', () => {
    setType(radio.value);
    // 주소에도 반영해서 새로고침하거나 링크를 공유해도 같은 유형이 열리게
    const url = new URL(location.href);
    url.searchParams.set('type', radio.value);
    history.replaceState(null, '', url);
  });
});

// ---------- 2. 오류 메시지 ----------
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
    valueMissing: '답변을 받을 이메일을 입력해 주세요.',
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
  visitDate: {
    valueMissing: '방문 희망일을 선택해 주세요.',
    rangeUnderflow: '내일 이후 날짜를 선택해 주세요.',
  },
  visitTime: { valueMissing: '방문 시간을 선택해 주세요.' },
  visitors: {
    valueMissing: '방문 인원을 입력해 주세요.',
    rangeUnderflow: '1명 이상 입력해 주세요.',
    rangeOverflow: '30명 이하로 입력해 주세요. 단체 견학은 전화로 문의해 주세요.',
    stepMismatch: '정수로 입력해 주세요.',
  },
  sampleProduct: { valueMissing: '체험할 제품을 선택해 주세요.' },
  sampleAddress: { valueMissing: '샘플을 받으실 주소를 입력해 주세요.' },
  asProduct: { valueMissing: '제품을 선택해 주세요.' },
  asCount: {
    valueMissing: '수량을 입력해 주세요.',
    rangeUnderflow: '1개 이상 입력해 주세요.',
  },
  agree: { valueMissing: '개인정보 수집·이용에 동의해 주세요.' },
};

// 브라우저 기본 검사로 안 되는 규칙은 직접 검사 (setCustomValidity)
function checkCustomRules(input) {
  if (input.name === 'visitDate' && input.value) {
    const [y, m, d] = input.value.split('-').map(Number);
    const isMonday = new Date(y, m - 1, d).getDay() === 1;
    input.setCustomValidity(isMonday ? '월요일은 휴무입니다. 다른 날짜를 선택해 주세요.' : '');
  }
}

function getErrorMessage(input) {
  checkCustomRules(input);
  const messages = MESSAGES[input.name] || {};
  for (const key in input.validity) {
    if (key !== 'valid' && input.validity[key]) {
      return messages[key] || input.validationMessage;
    }
  }
  return '';
}

function showError(name, message, elements) {
  const errorEl = form.querySelector(`[data-error-for="${name}"]`);
  if (errorEl) errorEl.textContent = message;
  elements.forEach((el) => {
    if (message) el.setAttribute('aria-invalid', 'true');
    else el.removeAttribute('aria-invalid');
  });
}

// 한 필드 검사 → 오류 표시. 통과하면 true
function validateField(input) {
  if (!input.willValidate) return true; // 숨겨진(disabled) 칸은 건너뜀
  const message = getErrorMessage(input);
  const targets = input.type === 'radio' ? [...form.querySelectorAll(`[name="${input.name}"]`)] : [input];
  showError(input.name, message, targets);
  return !message;
}

// 체크박스 묶음 중 "하나 이상 선택" 규칙 (A/S 증상)
function validateSymptoms() {
  const boxes = [...form.querySelectorAll('input[name="symptoms"]')];
  // 주의: fieldset이 disabled여도 안쪽 input의 .disabled는 false → :disabled 선택자로 확인
  if (boxes[0].matches(':disabled')) return true;
  const ok = boxes.some((b) => b.checked);
  showError('symptoms', ok ? '' : '증상을 하나 이상 선택해 주세요.', boxes);
  return ok;
}

function clearErrors(scope) {
  scope.querySelectorAll('.error-msg').forEach((el) => { el.textContent = ''; });
  scope.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
}

// 검사 대상: required, pattern, min/max 가 있는 칸
const fieldsToCheck = [...form.elements].filter(
  (el) => el.required || el.pattern || el.min || el.max
);

// 칸을 벗어날 때 검사, 이미 오류가 있으면 입력할 때마다 다시 검사
fieldsToCheck.forEach((el) => {
  el.addEventListener('blur', () => validateField(el));
  el.addEventListener('input', () => {
    if (el.getAttribute('aria-invalid') === 'true') validateField(el);
  });
  el.addEventListener('change', () => {
    if (['radio', 'checkbox', 'date', 'select-one'].includes(el.type)) validateField(el);
  });
});

form.querySelectorAll('input[name="symptoms"]').forEach((box) => {
  box.addEventListener('change', validateSymptoms);
});

// ---------- 3. 연락처 자동 하이픈 ----------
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

// ---------- 4. 글자 수 세기 ----------
const charCount = document.getElementById('char-count');

messageBox.addEventListener('input', () => {
  charCount.textContent = `${messageBox.value.length} / ${messageBox.maxLength}`;
});

// ---------- 5. 날짜 제한 ----------
// toISOString()은 UTC 기준이라 한국 시간 새벽에 날짜가 하루 밀릴 수 있어 직접 만듦
function toDateValue(date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-');
}

const today = new Date();
const tomorrow = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);

document.getElementById('deliveryDate').min = toDateValue(today);
document.getElementById('visitDate').min = toDateValue(tomorrow); // 방문은 하루 전까지 예약

// ---------- 6. 주소의 ?type= / ?product= 로 미리 선택 ----------
const params = new URLSearchParams(location.search);
setType(params.get('type') || 'quote');

const preselected = params.get('product');
if (preselected && PRODUCT_NAMES[preselected]) {
  const box = form.querySelector(`input[name="products"][value="${preselected}"]`);
  if (box) box.checked = true;
  document.getElementById('sampleProduct').value = preselected;
  document.getElementById('asProduct').value = preselected;
}

// ---------- 7. 제출 ----------
form.addEventListener('submit', async (e) => {
  e.preventDefault(); // 페이지 새로고침 막기

  // 모든 칸 검사 → 첫 번째 오류 칸으로 이동
  const invalid = fieldsToCheck.filter((el) => !validateField(el));
  if (!validateSymptoms()) invalid.push(form.querySelector('input[name="symptoms"]'));

  if (invalid.length > 0) {
    // 화면 위쪽에 있는 칸부터 포커스
    invalid.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
    invalid[0].focus();
    return;
  }

  const type = currentType();
  const data = new FormData(form);
  data.set('inquiryLabel', TYPES[type].label);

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

    showSuccess(type, data);
  } catch (err) {
    alert('전송에 실패했습니다. 잠시 후 다시 시도하시거나 063-000-0000으로 연락해 주세요.');
    submitButton.disabled = false;
    submitButton.textContent = TYPES[type].button;
  }
});

function showSuccess(type, data) {
  // 사용자가 입력한 값은 textContent로 넣어야 HTML로 해석되지 않아 안전함
  document.getElementById('success-title').textContent = TYPES[type].title;
  document.getElementById('success-detail').textContent = TYPES[type].summary(data);
  document.getElementById('success-next').textContent = TYPES[type].next;

  form.hidden = true;
  successBox.hidden = false;
  successBox.focus();
  successBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
}
