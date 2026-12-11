/* ========== HAMBURGER MENU ========== */
// 모바일에서 햄버거 버튼을 누르면 메뉴에 .open 클래스를 붙였다 뗐다 한다
const hamburgerBtn = document.querySelector('.hamburger');
const menuEl = document.querySelector('.menu');
const menuLinks = document.querySelectorAll('.menu a');

hamburgerBtn.addEventListener('click', function () {
  menuEl.classList.toggle('open');

  // 메뉴가 열려 있으면 버튼 글자를 X로, 닫혀 있으면 ☰로
  if (menuEl.classList.contains('open')) {
    hamburgerBtn.textContent = '✕';
  } else {
    hamburgerBtn.textContent = '☰';
  }
});

// 메뉴 안의 링크를 누르면 메뉴를 닫는다
menuLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    menuEl.classList.remove('open');
    hamburgerBtn.textContent = '☰';
  });
});

/* ========== DARK MODE ========== */
// 테마 버튼을 누르면 body에 .dark 클래스를 붙였다 뗐다 한다 (색은 CSS 변수가 바꿈)
const body = document.querySelector('body');
const themeBtn = document.querySelector('.theme-btn');

themeBtn.addEventListener('click', function () {
  body.classList.toggle('dark');

  // 다크모드면 해 모양, 라이트모드면 달 모양으로 버튼 글자 변경
  if (body.classList.contains('dark')) {
    themeBtn.textContent = '☀';
  } else {
    themeBtn.textContent = '☾';
  }
});
