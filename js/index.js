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

/* ========== 스크롤 등장 애니메이션 (GSAP + ScrollTrigger) ========== */
// 섹션 제목·슬라이더·사진·경고 카드·소개 글이 화면에 들어오면 아래에서 툭 튀어 오르며 나타난다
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
