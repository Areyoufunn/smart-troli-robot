// Smart Cart Presentation - Navigation Script

let currentSlide = 1;
const totalSlides = 12;

// DOM Elements
const slides = document.querySelectorAll('.slide');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const counter = document.getElementById('slideCounter');
const progress = document.getElementById('progress');

// Initialize
function init() {
    updateSlide();

    // Event listeners
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === ' ') {
            e.preventDefault();
            nextSlide();
        } else if (e.key === 'ArrowLeft') {
            prevSlide();
        } else if (e.key === 'Home') {
            currentSlide = 1;
            updateSlide();
        } else if (e.key === 'End') {
            currentSlide = totalSlides;
            updateSlide();
        }
    });

    // Touch support
    let touchStartX = 0;
    let touchEndX = 0;

    document.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    document.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });

    function handleSwipe() {
        const diff = touchStartX - touchEndX;
        if (Math.abs(diff) > 50) {
            if (diff > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
    }
}

function updateSlide() {
    // Hide all slides
    slides.forEach((slide, index) => {
        slide.classList.remove('active');
        if (index === currentSlide - 1) {
            slide.classList.add('active');
        }
    });

    // Update counter
    counter.textContent = `${currentSlide} / ${totalSlides}`;

    // Update progress bar
    const progressPercent = (currentSlide / totalSlides) * 100;
    progress.style.width = `${progressPercent}%`;

    // Update button states
    prevBtn.style.opacity = currentSlide === 1 ? '0.3' : '1';
    nextBtn.style.opacity = currentSlide === totalSlides ? '0.3' : '1';
}

function nextSlide() {
    if (currentSlide < totalSlides) {
        currentSlide++;
        updateSlide();
    }
}

function prevSlide() {
    if (currentSlide > 1) {
        currentSlide--;
        updateSlide();
    }
}

// Start
document.addEventListener('DOMContentLoaded', init);
