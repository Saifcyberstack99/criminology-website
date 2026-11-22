document.addEventListener('DOMContentLoaded', function () {
    const navToggle = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (navToggle && navMenu) {
        const closeMenu = function () {
            navToggle.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
            navMenu.classList.remove('active');
        };

        navToggle.addEventListener('click', function () {
            const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
            navToggle.classList.toggle('active', !isExpanded);
            navToggle.setAttribute('aria-expanded', String(!isExpanded));
            navMenu.classList.toggle('active', !isExpanded);
        });

        navMenu.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', closeMenu);
        });

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
                closeMenu();
                navToggle.focus();
            }
        });
    }

    const carousel = document.querySelector('.hero-carousel');
    if (carousel) {
        const track = carousel.querySelector('.carousel-track');
        const slides = Array.from(carousel.querySelectorAll('.carousel-slide'));
        const indicators = Array.from(carousel.querySelectorAll('.carousel-indicator'));
        const previousButton = carousel.querySelector('.carousel-previous');
        const nextButton = carousel.querySelector('.carousel-next');
        let currentSlide = 0;
        let autoplayTimer;

        const showSlide = function (index) {
            currentSlide = (index + slides.length) % slides.length;
            track.style.transform = 'translateX(-' + (currentSlide * 100) + '%)';

            slides.forEach(function (slide, slideIndex) {
                slide.setAttribute('aria-hidden', String(slideIndex !== currentSlide));
            });

            indicators.forEach(function (indicator, indicatorIndex) {
                const isActive = indicatorIndex === currentSlide;
                indicator.classList.toggle('active', isActive);
                indicator.setAttribute('aria-pressed', String(isActive));
            });
        };

        const stopAutoplay = function () {
            window.clearInterval(autoplayTimer);
        };

        const startAutoplay = function () {
            stopAutoplay();
            if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && slides.length > 1) {
                autoplayTimer = window.setInterval(function () {
                    showSlide(currentSlide + 1);
                }, 6000);
            }
        };

        previousButton.addEventListener('click', function () {
            showSlide(currentSlide - 1);
            startAutoplay();
        });

        nextButton.addEventListener('click', function () {
            showSlide(currentSlide + 1);
            startAutoplay();
        });

        indicators.forEach(function (indicator, index) {
            indicator.addEventListener('click', function () {
                showSlide(index);
                startAutoplay();
            });
        });

        carousel.addEventListener('mouseenter', stopAutoplay);
        carousel.addEventListener('mouseleave', startAutoplay);
        carousel.addEventListener('focusin', stopAutoplay);
        carousel.addEventListener('focusout', function (event) {
            if (!carousel.contains(event.relatedTarget)) {
                startAutoplay();
            }
        });

        showSlide(0);
        startAutoplay();
    }

    const registerForm = document.getElementById('registerForm');
    const formSuccess = document.getElementById('formSuccess');

    if (!registerForm) return;

    registerForm.addEventListener('submit', function (event) {
        event.preventDefault();

        const nameInput = document.getElementById('fullName');
        const emailInput = document.getElementById('email');
        const passwordInput = document.getElementById('password');
        const nameError = document.getElementById('nameError');
        const emailError = document.getElementById('emailError');
        const passwordError = document.getElementById('passwordError');

        const nameValue = nameInput.value.trim();
        const emailValue = emailInput.value.trim();
        const passwordValue = passwordInput.value;
        const nameRegex = /^[A-Za-z\s]{3,}$/;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d).{9,}$/;
        let isValid = true;

        [nameInput, emailInput, passwordInput].forEach((input) => {
            input.parentElement.classList.remove('error');
        });
        [nameError, emailError, passwordError].forEach((error) => {
            error.textContent = '';
        });
        if (formSuccess) {
            formSuccess.textContent = '';
        }

        if (!nameRegex.test(nameValue)) {
            nameError.textContent = 'Name must be at least 3 letters and can include spaces.';
            nameInput.parentElement.classList.add('error');
            isValid = false;
        }

        if (!emailRegex.test(emailValue)) {
            emailError.textContent = 'Please enter a valid email like name@example.com.';
            emailInput.parentElement.classList.add('error');
            isValid = false;
        }

        if (!passwordRegex.test(passwordValue)) {
            passwordError.textContent = 'Password must be at least 9 characters and include letters and numbers.';
            passwordInput.parentElement.classList.add('error');
            isValid = false;
        }

        if (isValid && formSuccess) {
            formSuccess.textContent = 'Registration successful! Welcome to CrimeLens.';
            registerForm.reset();
        }
    });
});