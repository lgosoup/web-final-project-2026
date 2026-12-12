/* ========== WEEKLY DROP 슬라이더 (Swiper) ========== */
// 메인 페이지 전용. 한 화면에 PC 3개, 태블릿 2개, 모바일 1개씩 보여 준다
const dropSwiper = new Swiper('.drop-swiper', {
  slidesPerView: 1,
  spaceBetween: 24,
  loop: true,
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  // 화면 너비가 이 값 이상일 때 적용 (CSS 중단점 767·1023과 맞춤)
  breakpoints: {
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  },
});
