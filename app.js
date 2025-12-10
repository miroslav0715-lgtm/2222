// Слайдер
const slider = document.querySelector('.slider');
const prevButton = document.querySelector('.prev-button');
const nextButton = document.querySelector('.next-button');
const slides = Array.from(slider.querySelectorAll('img'));
const slideCount = slides.length;
let slideIndex = 0;
let autoSlideInterval;

prevButton.addEventListener('click', () => {
    clearInterval(autoSlideInterval);
    showPreviousSlide();
});

nextButton.addEventListener('click', () => {
    clearInterval(autoSlideInterval);
    showNextSlide();
});

function showPreviousSlide() {
    slideIndex = (slideIndex - 1 + slideCount) % slideCount;
    updateSlider();
}

function showNextSlide() {
    slideIndex = (slideIndex + 1) % slideCount;
    updateSlider();
}

function updateSlider() {
    const offset = -slideIndex * 100;
    slider.style.transform = `translateX(${offset}%)`;
}

// Автопрокрутка
function startAutoSlide() {
    autoSlideInterval = setInterval(showNextSlide, 5000);
}

startAutoSlide();

// Полноэкранный режим
function openFullscreenImage(element) {
    const fullscreenContainer = document.getElementById('fullscreen-container');
    const fullscreenImage = document.getElementById('fullscreen-image');
    fullscreenImage.src = element.src;
    fullscreenContainer.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeFullscreenImage() {
    const fullscreenContainer = document.getElementById('fullscreen-container');
    fullscreenContainer.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Анимация при скролле
const animateElements = document.querySelectorAll('.animate-on-scroll');

function checkScroll() {
    animateElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            el.classList.add('visible');
        }
    });
}

window.addEventListener('scroll', checkScroll);
window.addEventListener('load', checkScroll);

// Кнопка "Наверх"
window.onscroll = function() {
    scrollFunction();
    checkScroll();
};

function scrollFunction() {
    const button = document.getElementById('scrollToTopButton');
    if (document.body.scrollTop > 400 || document.documentElement.scrollTop > 400) {
        button.style.display = 'block';
    } else {
        button.style.display = 'none';
    }
}

document.getElementById('scrollToTopButton').addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});