/* ========== CONTACT FORM 검증 ========== */
// SEND MESSAGE 버튼을 누르면 칸마다 값을 확인하고, 잘못된 칸에 .error 클래스를 붙인다
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const typeSelect = document.querySelector('#type');
const messageInput = document.querySelector('#message');
const submitBtn = document.querySelector('.submit-btn');

// 이메일 형식 검사용 정규식: 글자@글자.글자
const emailRule = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

submitBtn.addEventListener('click', function () {
  // 이름: 비어 있으면 에러
  if (nameInput.value === '') {
    nameInput.classList.add('error');
  } else {
    nameInput.classList.remove('error');
  }

  // 이메일: 형식에 맞지 않으면 에러 (빈 값도 형식에 맞지 않으므로 에러)
  if (emailRule.test(emailInput.value)) {
    emailInput.classList.remove('error');
  } else {
    emailInput.classList.add('error');
  }

  // 문의 유형: 선택하지 않으면(value가 '') 에러
  if (typeSelect.value === '') {
    typeSelect.classList.add('error');
  } else {
    typeSelect.classList.remove('error');
  }

  // 문의 내용: 비어 있으면 에러
  if (messageInput.value === '') {
    messageInput.classList.add('error');
  } else {
    messageInput.classList.remove('error');
  }
});
