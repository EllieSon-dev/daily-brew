
/* =====================================
   01. MAIN MENU
===================================== */

const menuItems = document.querySelectorAll('.main-menu > li');
const nav = document.getElementById('nav');
const mobileBtn = document.getElementById('mobileBtn');

// 메인메뉴 클릭
menuItems.forEach(item => {

    const mainLink = item.querySelector(':scope > a');

    mainLink.addEventListener('click', function(e) {

        e.preventDefault();

        const isActive = item.classList.contains('active');

        menuItems.forEach(menu => {
            menu.classList.remove('active');
        });

        if (!isActive) {
            item.classList.add('active');
        }

    });

});

// 메뉴 외부 클릭 시 서브메뉴 닫기
document.addEventListener('click', function(e) {

    if (!e.target.closest('.main-menu')) {
        menuItems.forEach(item => {
            item.classList.remove('active');
        });
    }

});

// 서브메뉴 클릭 후 모바일 메뉴 닫기
document.querySelectorAll('.sub-menu a').forEach(link => {

    link.addEventListener('click', function() {

        if (window.innerWidth <= 700) {
            nav.classList.remove('open');
            mobileBtn.textContent = '☰';
        }

    });

});


/* =====================================
   02. MOBILE MENU
===================================== */

mobileBtn.addEventListener('click', function() {

    nav.classList.toggle('open');

    mobileBtn.textContent =
        nav.classList.contains('open') ? '✕' : '☰';

});

// 화면 크기가 커지면 모바일 메뉴 초기화
window.addEventListener('resize', function() {

    if (window.innerWidth > 700) {
        nav.classList.remove('open');
        mobileBtn.textContent = '☰';
    }

});


/* =====================================
   03. MAIN SLIDE
===================================== */

const slideContainer = document.getElementById('slideContainer');
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const currentSlideText = document.getElementById('currentSlide');

let currentIndex = 0;
let slideInterval;

function showSlide(index) {

    // 마지막 슬라이드 다음은 처음으로
    if (index >= slides.length) {
        currentIndex = 0;
    }

    // 처음 슬라이드 이전은 마지막으로
    else if (index < 0) {
        currentIndex = slides.length - 1;
    }

    else {
        currentIndex = index;
    }

    // 슬라이드 이동
    slideContainer.style.transform =
        `translateX(-${currentIndex * 100}%)`;

    // 도트 활성화
    dots.forEach(dot => {
        dot.classList.remove('active');
    });

    dots[currentIndex].classList.add('active');

    // 슬라이드 번호 변경
    currentSlideText.textContent =
        String(currentIndex + 1).padStart(2, '0');

}


// 이전 버튼
document.getElementById('prevBtn')
    .addEventListener('click', function() {

        showSlide(currentIndex - 1);
        resetSlide();

    });


// 다음 버튼
document.getElementById('nextBtn')
    .addEventListener('click', function() {

        showSlide(currentIndex + 1);
        resetSlide();

    });


// 하단 도트 클릭
dots.forEach(dot => {

    dot.addEventListener('click', function() {

        const index = Number(this.dataset.index);

        showSlide(index);
        resetSlide();

    });

});


// 자동 슬라이드 시작
function startSlide() {

    slideInterval = setInterval(function() {

        showSlide(currentIndex + 1);

    }, 5000);

}


// 슬라이드 시간 초기화
function resetSlide() {

    clearInterval(slideInterval);
    startSlide();

}

startSlide();


/* =====================================
   04. NOTICE / GALLERY TAB
===================================== */

const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabButtons.forEach(button => {

    button.addEventListener('click', function() {

        // 기존 탭 비활성화
        tabButtons.forEach(btn => {
            btn.classList.remove('active');
        });

        tabContents.forEach(content => {
            content.classList.remove('active');
        });

        // 선택한 탭 활성화
        this.classList.add('active');

        const targetId = this.dataset.tab;
        const targetContent = document.getElementById(targetId);

        targetContent.classList.add('active');

    });

});


/* =====================================
   05. POPUP COMMON
===================================== */

function openPopup(id) {

    const popup = document.getElementById(id);

    if (popup) {
        popup.classList.add('show');
        document.body.style.overflow = 'hidden';
    }

}


function closePopup(id) {

    const popup = document.getElementById(id);

    if (popup) {
        popup.classList.remove('show');
    }

    // 다른 팝업이 열려 있는지 확인
    const openedPopup = document.querySelector('.popup-bg.show');

    if (!openedPopup) {
        document.body.style.overflow = '';
    }

}


// 닫기 버튼
document.querySelectorAll('[data-close]').forEach(button => {

    button.addEventListener('click', function() {

        closePopup(this.dataset.close);

    });

});


// 팝업 바깥 영역 클릭
document.querySelectorAll('.popup-bg').forEach(popup => {

    popup.addEventListener('click', function(e) {

        if (e.target === popup) {
            closePopup(popup.id);
        }

    });

});


// ESC 키로 팝업 닫기
document.addEventListener('keydown', function(e) {

    if (e.key === 'Escape') {

        document.querySelectorAll('.popup-bg.show').forEach(popup => {
            closePopup(popup.id);
        });

    }

});


/* =====================================
   06. PROMOTION POPUP
===================================== */

const promoModal = document.getElementById('promoModal');

// 이벤트 자세히 보기
document.getElementById('openPromo')
    .addEventListener('click', function() {

        openPopup('promoModal');

    });


// 오늘 하루 보지 않기
document.getElementById('hideToday')
    .addEventListener('click', function() {

        const today = new Date().toDateString();

        localStorage.setItem('hidePromoDate', today);

        closePopup('promoModal');

    });


// 최초 접속 시 이벤트 팝업
window.addEventListener('load', function() {

    const today = new Date().toDateString();

    const hideDate = localStorage.getItem('hidePromoDate');

    if (hideDate !== today) {

        setTimeout(function() {

            openPopup('promoModal');

        }, 700);

    }

});


/* =====================================
   07. CONTACT POPUP
===================================== */

function openContact() {

    openPopup('contactModal');

}


// 상단 메뉴 문의하기
document.getElementById('contactMenu')
    .addEventListener('click', function(e) {

        e.preventDefault();

        openContact();

        nav.classList.remove('open');
        mobileBtn.textContent = '☰';

        menuItems.forEach(item => {
            item.classList.remove('active');
        });

    });


// 바로가기 문의하기
document.getElementById('quickContact')
    .addEventListener('click', function(e) {

        e.preventDefault();

        openContact();

    });


// 푸터 문의하기
document.getElementById('footerContact')
    .addEventListener('click', function() {

        openContact();

    });


/* =====================================
   08. CONTACT FORM VALIDATION
===================================== */

const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e) {

    e.preventDefault();

    // 입력값 가져오기
    const name = document.getElementById('name').value.trim();

    const phone = document.getElementById('phone').value.trim();

    const message = document.getElementById('message').value.trim();

    const agree = document.getElementById('agree').checked;


    // 필수 항목 검사
    if (!name || !phone || !message || !agree) {

        alert('필수 항목을 입력해주세요');

        return;

    }


    // 입력 완료
    alert('문의가 접수되었습니다.');


    // 입력 폼 초기화
    contactForm.reset();


    // 팝업 닫기
    closePopup('contactModal');

});
