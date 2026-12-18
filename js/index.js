/* ========== WEEKLY DROP 슬라이더 (Swiper) ========== */
// 한 화면 카드 수: 기본 1개, 768px 이상 2개, 1024px 이상 3개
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
  // 화면 너비가 이 값 이상일 때 적용
  breakpoints: {
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  },
});

/* ========== 스크롤 등장 애니메이션 (GSAP + ScrollTrigger) ========== */
// 요소가 화면 85% 지점에 들어오면 아래에서 튀어 오르며 등장
gsap.registerPlugin(ScrollTrigger);

const revealEls = document.querySelectorAll('.section-title, .drop-swiper, .signature-img, .warning-list li, .about p');

revealEls.forEach(function (el) {
  gsap.from(el, {
    y: 60,
    opacity: 0,
    duration: 0.5,
    ease: 'back.out(2)',
    scrollTrigger: {
      trigger: el,
      start: 'top 85%',
    },
  });
});
