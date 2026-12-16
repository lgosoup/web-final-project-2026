/* ========== CONTACT FORM 검증 ========== */
// 버튼 클릭 → 칸마다 검사, 틀린 칸에 .error 추가
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const typeSelect = document.querySelector('#type');
const messageInput = document.querySelector('#message');
const submitBtn = document.querySelector('.submit-btn');
const modal = document.querySelector('.modal');
const closeBtns = document.querySelectorAll('.close, .close-btn');

// 이메일 형식: 글자@글자.글자 (점 연속 불가)
const emailRule = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;
// 빈 값이거나 공백만 있는 경우
const blankRule = /^\s*$/;

submitBtn.addEventListener('click', function () {
  // 하나라도 틀리면 false
  let isValid = true;

  // 이름: 빈 값·공백뿐이면 에러
  if (blankRule.test(nameInput.value)) {
    nameInput.classList.add('error');
    isValid = false;
  } else {
    nameInput.classList.remove('error');
  }

  // 이메일: 형식 불일치(빈 값 포함)면 에러
  if (emailRule.test(emailInput.value)) {
    emailInput.classList.remove('error');
  } else {
    emailInput.classList.add('error');
    isValid = false;
  }

  // 문의 유형: 미선택이면 에러
  if (typeSelect.value === '') {
    typeSelect.classList.add('error');
    isValid = false;
  } else {
    typeSelect.classList.remove('error');
  }

  // 문의 내용: 빈 값·공백뿐이면 에러
  if (blankRule.test(messageInput.value)) {
    messageInput.classList.add('error');
    isValid = false;
  } else {
    messageInput.classList.remove('error');
  }

  // 모두 통과 → 성공 모달 열기 (실제 전송 없음)
  if (isValid) {
    modal.classList.add('open');
  }
});

/* ========== SUCCESS MODAL ========== */
// ×, CLOSE 클릭 → 모달 .open 제거
closeBtns.forEach(function (btn) {
  btn.addEventListener('click', function () {
    modal.classList.remove('open');
  });
});
