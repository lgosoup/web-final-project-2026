/* ========== HAMBURGER MENU ========== */
// 버튼 클릭 → .menu에 .open 토글
const hamburgerBtn = document.querySelector('.hamburger');
const menuEl = document.querySelector('.menu');
const menuLinks = document.querySelectorAll('.menu a');

hamburgerBtn.addEventListener('click', function () {
  menuEl.classList.toggle('open');

  // 열림: ✕ / 닫힘: ☰
  if (menuEl.classList.contains('open')) {
    hamburgerBtn.textContent = '✕';
  } else {
    hamburgerBtn.textContent = '☰';
  }
});

// 메뉴 링크 클릭 → 메뉴 닫기
menuLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    menuEl.classList.remove('open');
    hamburgerBtn.textContent = '☰';
  });
});

/* ========== DARK MODE ========== */
// 버튼 클릭 → toggleDarkMode 실행
const body = document.querySelector('body');
const themeBtn = document.querySelector('.theme-btn');

// body에 .dark 토글
function toggleDarkMode() {
  body.classList.toggle('dark');

  // 다크: ☀ / 라이트: ☾
  if (body.classList.contains('dark')) {
    themeBtn.textContent = '☀';
  } else {
    themeBtn.textContent = '☾';
  }
}

themeBtn.addEventListener('click', function () {
  toggleDarkMode();
});
