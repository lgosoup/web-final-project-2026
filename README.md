# 기획서

- 프로젝트 유형: Responsive Brand Website / 브랜드 소개
- 브랜드: **CAFF'D.** (캐프트)
- 업종: 가상의 커피·디저트 브랜드
- 제작 페이지: `index.html`, `contact.html`
- 기술: HTML, CSS, Vanilla JavaScript, Swiper, GSAP, ScrollTrigger
- 사이트: https://lgosoup.github.io/web-final-project-2026/

## 1. 주제 · 브랜드명 · 타깃

| 항목 | 내용 |
|---|---|
| 주제 | 브랜드 소개 — 가상의 커피·디저트 카페 |
| 브랜드명 | **CAFF'D.** — Caffeine / Caffeinated를 줄여 바꾼 이름. 커피·카페인·각성을 떠올리게 하는 짧고 강렬한 이름 |
| 콘셉트 | 저당·제로·디카페인 같은 웰빙 흐름과 반대되는 **Anti-Wellness**. 가격이 아니라 달고 진한 맛, 풍성한 토핑, 매주 바뀌는 메뉴로 차별화 |
| 타깃 | 20–30대 성인, 특히 Z세대 감성에 반응하는 소비자. 절제보다 맛·만족감·새로운 경험을 중시하고, 일탈·스트레스 해소·자기 보상을 원함 |

## 2. 페이지 구성 (섹션 4개 이상)

| 페이지 | 구성 |
|---|---|
| 공통 | Header(로고, MENU / ABOUT / CONTACT, 다크모드 토글, 모바일 햄버거 버튼), Footer(브랜드명, 링크, 저작권 문구) |
| 메인 `index.html` | Hero 포함 **섹션 5개** (아래 표) |
| 문의하기 `contact.html` | 입력 항목 4개(이름, 이메일, 문의 유형, 문의 내용) + 제출 성공 모달 |

| 순서 | 섹션 | 내용 | 배치 |
|---|---|---|---|
| 1 | Hero | 브랜드 첫인상, 슬로건 | 큰 영문 제목과 컵 이미지 4개 좌우 배치 |
| 2 | Weekly Drop | 이번 주 한정 메뉴와 판매 기간 | Swiper 슬라이더 |
| 3 | Signature | 상시 대표 메뉴 | 이미지·문구 좌우 분할 |
| 4 | Warning | 카페인·당류·칼로리 경고 | 경고 옐로우 배경, 정보 3개 |
| 5 | About | Anti-Wellness 브랜드 철학 | 전체 너비 배너 |

섹션마다 배경색과 배치를 다르게 해 같은 디자인이 반복되지 않게 했다. 두 페이지는 서로 링크로 연결했다(문의 페이지 로고 → 메인, 메인 GNB CONTACT → 문의 페이지).

## 3. 사용할 라이브러리와 이유

| 라이브러리 | 적용 영역 | 이유 |
|---|---|---|
| Swiper | Weekly Drop | 매주 바뀌는 메뉴를 슬라이드로 보여 주기 위해. 이전·다음 버튼, 페이지 표시, 화면 너비별 노출 개수(3/2/1개), 모바일 터치 지원 |
| GSAP | 섹션 제목·슬라이더·사진 등 | 아래에서 튀어 오르는 강렬한 등장 효과로 브랜드의 빠르고 강한 느낌 표현 |
| ScrollTrigger | Weekly Drop·Signature·Warning·About | GSAP 플러그인. 스크롤해서 요소가 화면에 들어올 때 등장 효과 실행 |

Hero 첫 화면 등장 효과는 라이브러리 없이 CSS `@keyframes`로 구현했다. 스크롤 애니메이션은 ScrollTrigger 하나로 통일했다.

## 4. 필수 요건 배치 계획

| 필수 요건 | 배치 위치 | 구현 방식 |
|---|---|---|
| 1. 반응형 | 두 페이지 전체 | 데스크톱 퍼스트(`max-width`). `max-width: 1023px`(태블릿), `max-width: 767px`(모바일) 미디어쿼리. 모바일에서 GNB를 숨기고 햄버거 버튼으로 메뉴를 열고 닫음(`.menu`에 `.open` 클래스) |
| 2. 다크모드 | 두 페이지 헤더의 토글 버튼 `.theme-btn` | 클릭하면 `toggleDarkMode` 함수가 `body`에 `.dark` 클래스를 붙였다 뗌. 색상은 CSS 변수로 관리하고 `.dark`에서 변수 값만 바꿈. 새로고침하면 라이트모드 |
| 3. 모달 | 문의 페이지 성공 모달 `.modal` | 검증을 통과하면 `.open`을 붙여 열고, × 버튼과 CLOSE 버튼으로 닫음 |
| 4. 폼 에러 확인 | 문의 페이지 입력 4개 | 이름·이메일·문의 유형·문의 내용 필수. 이메일은 정규식으로 형식 검사. 틀린 칸에 `.error`를 붙여 빨간 테두리와 에러 메시지 표시 |
| 5. 라이브러리 | 메인 페이지 | Swiper 슬라이더(Weekly Drop), GSAP·ScrollTrigger 스크롤 등장 효과 |

# 프로젝트 설명

## 사이트 소개

CAFF'D.는 저당·제로·디카페인 같은 웰빙 흐름과 반대로, 진하고 달고 과한 커피와 디저트를 파는 가상의 Anti-Wellness 카페다. 사이트는 메인 페이지와 문의 페이지 2개로 구성되며, 매주 바뀌는 한정 메뉴(Weekly Drop)와 카페인·당류·칼로리를 숨기지 않고 크게 보여 주는 경고 섹션(Warning)이 핵심 콘텐츠다.

## 파일 구성

| 파일 | 역할 |
|---|---|
| `index.html` | 메인 페이지 (Hero, Weekly Drop, Signature, Warning, About) |
| `contact.html` | 문의 페이지 (문의 폼, 성공 모달) |
| `css/reset.css` | 브라우저 기본 스타일 초기화 |
| `css/style.css` | 전체 스타일, 색상 변수, 애니메이션, 반응형 미디어쿼리 |
| `js/main.js` | 두 페이지 공통: 햄버거 메뉴, 다크모드 |
| `js/index.js` | 메인 페이지: Swiper 슬라이더, GSAP·ScrollTrigger 등장 효과 |
| `js/contact.js` | 문의 페이지: 폼 검증, 성공 모달 |
| `images/` | 로고, 파비콘, 컵·메뉴·Signature 사진, 공유용 이미지 |

## 주요 기능

| 기능 | 내용 |
|---|---|
| 반응형 | PC(1024px 이상), 태블릿(1023px 이하), 모바일(767px 이하) 세 구간. 모바일에서는 GNB 대신 햄버거 메뉴 |
| 다크모드 | 헤더의 ☾/☀ 버튼으로 두 페이지 전체 색 전환. 새로고침하면 라이트모드 |
| Hero 등장 효과 | CSS `@keyframes`. 글은 아래에서 올라오고, 컵 묶음은 위에서 떨어져 튕기며, 컵 4개가 차례로 나타남 |
| Weekly Drop 슬라이더 | Swiper. 이전·다음 버튼, 페이지 점, 무한 반복. 한 화면에 PC 3개, 태블릿 2개, 모바일 1개 |
| 스크롤 등장 효과 | GSAP·ScrollTrigger. 섹션 제목·슬라이더·사진·경고 카드·소개 글이 화면에 들어오면 아래에서 튀어 오르며 나타남 |
| 문의 폼 검증 | 이름·이메일·문의 유형·문의 내용 필수, 이메일 형식 검사. 틀린 칸에 빨간 테두리와 에러 메시지 |
| 성공 모달 | 모든 칸이 맞으면 `GOT IT.` 모달 표시(실제 전송 없음). ×와 CLOSE 버튼으로 닫기 |

## 디자인

| 항목 | 내용 |
|---|---|
| 핵심 색 | 애시드 라임 `#E8FC38`, 블랙 `#151515` |
| 섹션 색 | Weekly Drop·문의 크림 `#F4E8DC`, Warning 옐로우 `#F7D63C`, About 라벤더 `#ECD0F6` |
| 다크모드 색 | 배경 `#151515`, 보조 배경 `#242424`, 카드 `#363636`, 글자 `#F5F5F5`. Hero의 라임 배경은 브랜드 대표색이라 다크모드에서도 그대로 둠 |
| 글꼴 | 기본 `sans-serif`, 제목은 굵기 900의 대문자 영문 |
| 레이아웃 | 콘텐츠 폭 최대 1100px(`.inner`), 섹션마다 배경과 배치를 다르게 구성 |

# 코드 설명

## 문항 1. 다크모드 토글 흐름 (JS)

관련 파일: `index.html`·`contact.html`(버튼), `js/main.js`(`toggleDarkMode` 함수), `css/style.css`(색상 변수)

**흐름: 클릭 이벤트 → 함수 실행 → `body`의 클래스 변화 → CSS 변수 값 교체**

1. **이벤트**: 헤더의 `<button type="button" class="theme-btn">☾</button>`을 클릭하면 `click` 이벤트가 발생한다.
2. **함수**: 클릭 이벤트가 `toggleDarkMode()` 함수를 호출한다.
3. **클래스 변화**: 함수 안에서 `body.classList.toggle('dark')`가 `body`에 `dark` 클래스가 없으면 붙이고, 있으면 뗀다.
4. **화면 변화**: CSS에서 `.dark` 선택자가 `body`에 적용되면 색상 변수 값이 다크모드 값으로 바뀐다. 각 요소는 `var(--color-bg)`처럼 변수를 쓰고 있어서 페이지 전체 색이 한 번에 바뀐다. 다시 클릭하면 클래스가 빠지고 `:root`의 라이트모드 값으로 돌아간다.

`js/main.js` (28–45행)

```js
const body = document.querySelector('body');
const themeBtn = document.querySelector('.theme-btn');

function toggleDarkMode() {
  body.classList.toggle('dark');

  if (body.classList.contains('dark')) {
    themeBtn.textContent = '☀';
  } else {
    themeBtn.textContent = '☾';
  }
}

themeBtn.addEventListener('click', function () {
  toggleDarkMode();
});
```

| 줄 | 역할 |
|---|---|
| `const body = document.querySelector('body');` | 클래스를 붙일 `body` 요소를 찾아 변수 `body`에 저장한다. |
| `const themeBtn = document.querySelector('.theme-btn');` | 헤더의 다크모드 버튼(`.theme-btn`)을 찾아 변수 `themeBtn`에 저장한다. |
| `function toggleDarkMode() {` | 다크모드를 켜고 끄는 함수 `toggleDarkMode`를 만든다. 아래 줄들이 이 함수 안의 코드다. |
| `body.classList.toggle('dark');` | `body`에 `dark` 클래스가 없으면 추가하고, 있으면 제거한다. 실제 색 전환은 이 한 줄로 일어난다. |
| `if (body.classList.contains('dark')) {` | 토글한 뒤 `body`에 `dark`가 있는지(다크모드인지) 확인한다. |
| `themeBtn.textContent = '☀';` | 다크모드가 되었으면 버튼 글자를 해 모양으로 바꿔 "누르면 밝아진다"는 것을 보여 준다. |
| `themeBtn.textContent = '☾';` | 라이트모드로 돌아왔으면 버튼 글자를 다시 달 모양으로 바꾼다. |
| `themeBtn.addEventListener('click', function () {` | 버튼(`themeBtn`)에 `click` 이벤트를 등록한다. 클릭할 때마다 중괄호 안의 코드가 실행된다. |
| `toggleDarkMode();` | 클릭하면 위에서 만든 `toggleDarkMode` 함수를 호출한다. |

`css/style.css` (3–38행 중 일부)

```css
:root {
  --color-bg: #ffffff;
  --color-surface: #f4e8dc;
  --color-text: #151515;
}

.dark {
  --color-bg: #151515;
  --color-surface: #242424;
  --color-text: #f5f5f5;
}

body {
  background: var(--color-bg);
  color: var(--color-text);
}
```

- `:root`에는 라이트모드 색을 변수로 정해 둔다.
- `.dark`에는 같은 이름의 변수에 다크모드 색만 다시 넣는다. `body`에 `.dark`가 붙으면 이 값이 `:root`의 값보다 우선해서 적용된다.
- `body`, 카드(`--color-card`), Weekly Drop 배경(`--color-surface`), Warning(`--color-warning-bg`), About(`--color-about`) 등이 모두 변수로 색을 받기 때문에, JS는 클래스 하나만 바꾸고 색은 CSS가 바꾼다.
- 저장 기능은 쓰지 않아서 새로고침하면 클래스가 없는 라이트모드로 돌아간다.

## 문항 2. 반응형 영역: Warning 함량 정보 (HTML + CSS)

**HTML 구조** (`index.html`)

```html
<section class="warning" id="warning">
  <div class="inner">
    <h2 class="section-title"><span class="warning-icon">⚠</span> KNOW YOUR DOSE.</h2>
    <p class="warning-sub">CAFF'D. 메뉴 한 잔(LARGE)에 들어 있는 최대 함량입니다.</p>
    <ul class="warning-list">
      <li>
        <h3>CAFFEINE</h3>
        <p class="warning-num">300mg</p>
        <p>성인 하루 권고량 400mg의 약 75%</p>
      </li>
      <li> ... SUGAR ... </li>
      <li> ... CALORIES ... </li>
    </ul>
    <p class="warning-notice">...</p>
  </div>
</section>
```

- `section.warning` 안의 `div.inner`가 내용 폭을 잡고, 함량 정보 3개는 `ul.warning-list` 안의 `li` 3개로 되어 있다.
- 각 `li`는 항목 이름(`h3`), 큰 숫자(`p.warning-num`), 설명(`p`)으로 구성된다.

**기본(PC) CSS** — `css/style.css`

```css
.warning-list {
  margin-top: 40px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.warning-num {
  margin: 8px 0;
  font-size: 56px;
  font-weight: 900;
  line-height: 1;
}
```

- `display: grid`와 `grid-template-columns: repeat(3, 1fr)`로 `li` 3개를 같은 너비의 3칸으로 가로로 나란히 놓는다. 칸 사이는 `gap: 24px`.
- 숫자(`.warning-num`)는 `font-size: 56px`로 가장 크게 보여 준다.

**미디어쿼리** — 데스크톱 퍼스트(`max-width`) 방식

```css
@media (max-width: 1023px) {
  .warning-num {
    font-size: 40px;
  }
}

@media (max-width: 767px) {
  .warning-list {
    grid-template-columns: 1fr;
  }
}
```

| 화면 폭 | 조건 | 바뀌는 속성 | 화면 변화 |
|---|---|---|---|
| 1024px 이상 (PC) | 기본 CSS | `grid-template-columns: repeat(3, 1fr)`, `font-size: 56px` | 카페인·당류·칼로리 카드 3개가 한 줄에 가로로 놓인다. |
| 768–1023px (태블릿) | `@media (max-width: 1023px)` | `.warning-num`의 `font-size` 56px → 40px | 3칸 배치는 유지하고, 칸이 좁아진 만큼 큰 숫자 크기를 줄여 `780kcal` 같은 숫자가 칸 밖으로 넘치지 않게 한다. |
| 767px 이하 (모바일) | `@media (max-width: 767px)` | `.warning-list`의 `grid-template-columns` `repeat(3, 1fr)` → `1fr` | 한 칸짜리 그리드가 되어 카드 3개가 위에서 아래로 세로로 쌓인다. 각 카드가 화면 폭을 다 써서 숫자와 설명을 읽기 쉬워진다. 숫자 크기 40px는 위 태블릿 조건(1023px 이하)이 모바일에도 그대로 적용된 값이다. |

미디어쿼리 안에는 바뀌는 속성만 적고, 나머지(`display: grid`, `gap: 24px`, 테두리 등)는 기본 CSS 값을 그대로 쓴다.
