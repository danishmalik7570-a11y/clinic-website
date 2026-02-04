// script.js - Enhanced JavaScript for Clinic Landing Page

// Use strict mode for better error catching and performance
'use strict';

// Initialize all functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // ==============================
    // Performance Optimization
    // ==============================
    
    // Cache common DOM queries for better performance
    const domCache = {
        header: document.querySelector('header'),
        navLinks: document.querySelector('.nav-links'),
        menuToggle: document.querySelector('.menu-toggle'),
        backToTopBtn: document.getElementById('backToTop'),
        appointmentForm: document.getElementById('appointmentForm'),
        successModal: document.getElementById('successModal'),
        sections: document.querySelectorAll('section'),
        navItems: document.querySelectorAll('.nav-links a'),
        allLinks: document.querySelectorAll('a[href^="#"]')
    };
    
    // Debounce function to limit expensive operations
    function debounce(func, wait = 20, immediate = false) {
        let timeout;
        return function() {
            const context = this, args = arguments;
            const later = function() {
                timeout = null;
                if (!immediate) func.apply(context, args);
            };
            const callNow = immediate && !timeout;
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
            if (callNow) func.apply(context, args);
        };
    }
    
    // ==============================
    // Swiper Sliders Initialization
    // ==============================
    
    // Initialize sliders if they exist on the page
    try {
        // Hero Slider
        if (document.querySelector('.hero-swiper')) {
            const heroSwiper = new Swiper('.hero-swiper', {
                slidesPerView: 1,
                spaceBetween: 0,
                loop: true,
                effect: 'fade',
                fadeEffect: { crossFade: true },
                autoplay: {
                    delay: 5000,
                    disableOnInteraction: false,
                },
                speed: 1000,
                pagination: {
                    el: '.hero-swiper .swiper-pagination',
                    clickable: true,
                    type: 'bullets',
                    dynamicBullets: true
                },
                navigation: {
                    nextEl: '.hero-swiper .swiper-button-next',
                    prevEl: '.hero-swiper .swiper-button-prev',
                },
                on: {
                    init: function() {
                        console.log('Hero slider initialized');
                    }
                }
            });

            // Pre-load next slide images for smoother transitions
            heroSwiper.on('slideChange', function() {
                const nextSlideIdx = (heroSwiper.activeIndex + 1) % heroSwiper.slides.length;
                const nextSlide = heroSwiper.slides[nextSlideIdx];
                if (nextSlide) {
                    const bgImg = window.getComputedStyle(nextSlide).getPropertyValue('background-image');
                    if (bgImg && bgImg !== 'none') {
                        const imgUrl = bgImg.match(/url\((['"])?(.*?)\1\)/);
                        if (imgUrl && imgUrl[2]) {
                            const img = new Image();
                            img.src = imgUrl[2];
                        }
                    }
                }
            });
        }
        
        // Services Slider
        if (document.querySelector('.services-swiper')) {
            const servicesSwiper = new Swiper('.services-swiper', {
                slidesPerView: 1,
                spaceBetween: 20,
                loop: true,
                autoplay: {
                    delay: 4000,
                    disableOnInteraction: false,
                },
                speed: 800,
                pagination: {
                    el: '.services-swiper .swiper-pagination',
                    clickable: true,
                },
                navigation: {
                    nextEl: '.services-swiper .swiper-button-next',
                    prevEl: '.services-swiper .swiper-button-prev',
                },
                breakpoints: {
                    576: {
                        slidesPerView: 2,
                        spaceBetween: 20,
                    },
                    992: {
                        slidesPerView: 3,
                        spaceBetween: 30,
                    },
                },
                on: {
                    slideChange: function() {
                        animateServicesCards();
                    }
                }
            });
            
            function animateServicesCards() {
                const activeSlides = document.querySelectorAll('.services-swiper .swiper-slide-active, .services-swiper .swiper-slide-next, .services-swiper .swiper-slide-next + .swiper-slide');
                activeSlides.forEach((slide, index) => {
                    setTimeout(() => {
                        slide.querySelector('.service-card')?.classList.add('animated');
                    }, index * 100);
                });
            }
        }
        
        // Reviews Slider
        if (document.querySelector('.reviews-swiper')) {
            const reviewsSwiper = new Swiper('.reviews-swiper', {
                slidesPerView: 1,
                spaceBetween: 30,
                loop: true,
                autoplay: {
                    delay: 5000,
                    disableOnInteraction: false,
                },
                speed: 800,
                pagination: {
                    el: '.reviews-swiper .swiper-pagination',
                    clickable: true,
                    dynamicBullets: true
                },
                navigation: {
                    nextEl: '.reviews-swiper .swiper-button-next',
                    prevEl: '.reviews-swiper .swiper-button-prev',
                },
                breakpoints: {
                    768: {
                        slidesPerView: 2,
                        spaceBetween: 30,
                    },
                    1200: {
                        slidesPerView: 3,
                        spaceBetween: 30,
                    },
                },
                on: {
                    init: function() {
                        document.querySelectorAll('.review-card').forEach(card => {
                            card.classList.add('review-animated');
                        });
                    },
                    slideChange: function() {
                        // Add slide-in animation to active slides
                        document.querySelectorAll('.reviews-swiper .swiper-slide').forEach(slide => {
                            slide.querySelector('.review-card')?.classList.remove('slide-in');
                        });
                        
                        setTimeout(() => {
                            document.querySelectorAll('.reviews-swiper .swiper-slide-active, .reviews-swiper .swiper-slide-next, .reviews-swiper .swiper-slide-next + .swiper-slide').forEach((slide, index) => {
                                setTimeout(() => {
                                    slide.querySelector('.review-card')?.classList.add('slide-in');
                                }, index * 150);
                            });
                        }, 50);
                    }
                }
            });
        }
    } catch (error) {
        console.error("Error initializing sliders:", error);
    }

    // ==============================
    // Header Scroll Effect
    // ==============================
    function updateHeaderOnScroll() {
        if (window.scrollY > 100) {
            domCache.header.classList.add('scrolled');
        } else {
            domCache.header.classList.remove('scrolled');
        }
    }
    
    // Run on initial load
    updateHeaderOnScroll();
    
    // Add scroll event listener with debounce for better performance
    window.addEventListener('scroll', debounce(updateHeaderOnScroll, 10));

    // ==============================
    // Mobile Menu Toggle - Enhanced with accessibility
    // ==============================
    if (domCache.menuToggle) {
        domCache.menuToggle.setAttribute('aria-expanded', 'false');
        domCache.menuToggle.setAttribute('aria-label', 'Open menu');
        
        domCache.menuToggle.addEventListener('click', function() {
            const isExpanded = domCache.navLinks.classList.contains('active');
            domCache.navLinks.classList.toggle('active');
            
            // Set proper ARIA attributes for accessibility
            this.setAttribute('aria-expanded', !isExpanded);
            this.setAttribute('aria-label', isExpanded ? 'Open menu' : 'Close menu');
            
            // Toggle icon with class
            const icon = this.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-times');
            }
            
            // Prevent body scrolling when menu is open
            document.body.classList.toggle('menu-open', !isExpanded);
        });
        
        // Close menu when clicking a nav link
        domCache.navItems.forEach(item => {
            item.addEventListener('click', function() {
                domCache.navLinks.classList.remove('active');
                domCache.menuToggle.setAttribute('aria-expanded', 'false');
                domCache.menuToggle.setAttribute('aria-label', 'Open menu');
                
                // Reset icon
                const icon = domCache.menuToggle.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
                
                // Re-enable body scrolling
                document.body.classList.remove('menu-open');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            const isClickInsideMenu = domCache.navLinks.contains(event.target);
            const isClickOnToggle = domCache.menuToggle.contains(event.target);
            
            if (!isClickInsideMenu && !isClickOnToggle && domCache.navLinks.classList.contains('active')) {
                domCache.navLinks.classList.remove('active');
                domCache.menuToggle.setAttribute('aria-expanded', 'false');
                domCache.menuToggle.setAttribute('aria-label', 'Open menu');
                
                // Reset icon
                const icon = domCache.menuToggle.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
                
                // Re-enable body scrolling
                document.body.classList.remove('menu-open');
            }
        });
    }

    // ==============================
    // Back to Top Button
    // ==============================
    if (domCache.backToTopBtn) {
        function updateBackToTopButton() {
            if (window.scrollY > 300) {
                domCache.backToTopBtn.classList.add('active');
            } else {
                domCache.backToTopBtn.classList.remove('active');
            }
        }
        
        // Run on initial load
        updateBackToTopButton();
        
        // Add scroll event listener with debounce
        window.addEventListener('scroll', debounce(updateBackToTopButton, 50));
        
        // Scroll to top when clicking the button - with smooth animation
        domCache.backToTopBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Smooth scroll with animation
            const scrollToTop = () => {
                const c = document.documentElement.scrollTop || document.body.scrollTop;
                if (c > 0) {
                    window.requestAnimationFrame(scrollToTop);
                    window.scrollTo(0, c - c / 8);
                }
            };
            scrollToTop();
        });
    }

    // ==============================
    // Appointment Form Handling - Django Integration Version
    // ==============================
    if (domCache.appointmentForm) {
        // Add floating label behavior
        const formControls = document.querySelectorAll('.form-group input, .form-group select, .form-group textarea');
        formControls.forEach(control => {
            // Check initial state
            if (control.value) {
                control.classList.add('has-value');
            }
            
            // Add event listeners
            control.addEventListener('focus', function() {
                this.parentElement.classList.add('focused');
            });
            
            control.addEventListener('blur', function() {
                this.parentElement.classList.remove('focused');
                if (this.value) {
                    this.classList.add('has-value');
                } else {
                    this.classList.remove('has-value');
                }
            });
            
            // For select elements
            if (control.tagName === 'SELECT') {
                control.addEventListener('change', function() {
                    if (this.value) {
                        this.classList.add('has-value');
                    } else {
                        this.classList.remove('has-value');
                    }
                });
            }
        });

        // Check if we're using Django form submission or static form
        if (document.querySelector('input[name="csrfmiddlewaretoken"]')) {
            // Django form - use Django validation
            domCache.appointmentForm.addEventListener('submit', function(e) {
                let isValid = validateForm();
                if (!isValid) {
                    e.preventDefault();
                }
            });
        } else {
            // Static form - use modal
            domCache.appointmentForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                let isValid = validateForm();
                
                if (isValid && domCache.successModal) {
                    domCache.successModal.style.display = 'flex';
                    domCache.appointmentForm.reset();
                    
                    // Reset form control states
                    formControls.forEach(control => {
                        control.classList.remove('has-value');
                    });
                }
            });
            
            // Set up modal functionality if it exists
            if (domCache.successModal) {
                const closeModalBtn = document.querySelector('.close-modal');
                const closeModalOkBtn = document.getElementById('closeModal');
                
                if (closeModalBtn) {
                    closeModalBtn.addEventListener('click', function() {
                        domCache.successModal.style.display = 'none';
                    });
                }
                
                if (closeModalOkBtn) {
                    closeModalOkBtn.addEventListener('click', function() {
                        domCache.successModal.style.display = 'none';
                    });
                }
                
                // Close modal when clicking outside
                window.addEventListener('click', function(e) {
                    if (e.target === domCache.successModal) {
                        domCache.successModal.style.display = 'none';
                    }
                });
                
                // Close modal with Escape key
                document.addEventListener('keydown', function(e) {
                    if (e.key === 'Escape' && domCache.successModal.style.display === 'flex') {
                        domCache.successModal.style.display = 'none';
                    }
                });
            }
        }
        
        // Auto-dismiss Django messages after 5 seconds
        const djangoMessages = document.querySelectorAll('.django-messages .message');
        if (djangoMessages.length > 0) {
            setTimeout(() => {
                djangoMessages.forEach(message => {
                    message.style.opacity = '0';
                    setTimeout(() => {
                        message.remove();
                    }, 300);
                });
            }, 5000);
        }
        
        function validateForm() {
            let isValid = true;
            
            // Get form fields
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const phone = document.getElementById('phone');
            const service = document.getElementById('service');
            const message = document.getElementById('message');
            
            // Reset previous error messages
            document.querySelectorAll('.error-message').forEach(el => el.remove());
            document.querySelectorAll('.form-group input.error, .form-group select.error, .form-group textarea.error').forEach(el => {
                el.classList.remove('error');
            });
            
            // Validate each field
            if (!name?.value?.trim()) {
                showError(name, 'Please enter your name');
                isValid = false;
            }
            
            if (email && !validateEmail(email.value)) {
                showError(email, 'Please enter a valid email address');
                isValid = false;
            }
            
            if (phone && !validatePhone(phone.value)) {
                showError(phone, 'Please enter a valid phone number');
                isValid = false;
            }
            
            if (service && !service.value) {
                showError(service, 'Please select a service');
                isValid = false;
            }
            
            if (message && !message.value.trim()) {
                showError(message, 'Please enter your message');
                isValid = false;
            }
            
            return isValid;
        }
    }
    
    // Form validation helper functions
    function showError(input, message) {
        if (!input) return;
        
        input.classList.add('error');
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        input.parentElement.appendChild(errorDiv);
        
        // Scroll to first error
        if (document.querySelector('.error-message') === errorDiv) {
            setTimeout(() => {
                input.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 100);
        }
        
        // Add shake animation
        input.classList.add('shake');
        setTimeout(() => {
            input.classList.remove('shake');
        }, 600);
    }
    
    function validateEmail(email) {
        const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }
    
    function validatePhone(phone) {
        const re = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
        return re.test(String(phone));
    }

    // ==============================
    // Smooth Scrolling for All Links - With animation
    // ==============================
    domCache.allLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Skip links with href="#"
            if (this.getAttribute('href') !== '#') {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    const headerHeight = domCache.header.offsetHeight;
                    const targetPosition = targetElement.offsetTop - headerHeight - 20; // 20px buffer
                    
                    // Smooth scroll with animation and easing
                    const startPosition = window.pageYOffset;
                    const distance = targetPosition - startPosition;
                    const duration = 800; // ms
                    let start = null;
                    
                    function step(timestamp) {
                        if (!start) start = timestamp;
                        const progress = timestamp - start;
                        
                        // Easing function - easeInOutQuad
                        const easeProgress = progress < duration / 2 
                            ? 2 * Math.pow(progress / duration, 2) 
                            : 1 - Math.pow(-2 * progress / duration + 2, 2) / 2;
                        
                        window.scrollTo(0, startPosition + distance * easeProgress);
                        
                        if (progress < duration) {
                            window.requestAnimationFrame(step);
                        }
                    }
                    
                    window.requestAnimationFrame(step);
                }
            }
        });
    });

    // ==============================
    // Active Navigation Highlight - Enhanced
    // ==============================
    function highlightNavOnScroll() {
        const scrollPosition = window.scrollY;
        let currentSection = '';
        
        // Find current section
        domCache.sections.forEach(section => {
            const sectionId = section.getAttribute('id');
            if (!sectionId) return;
            
            const headerHeight = domCache.header.offsetHeight;
            const sectionTop = section.offsetTop - headerHeight - 50;
            const sectionBottom = sectionTop + section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                currentSection = `#${sectionId}`;
            }
        });
        
        // Special case for home
        if (scrollPosition < 100) {
            currentSection = '#home';
        }
        
        // Update active class
        domCache.navItems.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === currentSection) {
                link.classList.add('active');
            }
        });
    }
    
    // Run on initial load
    highlightNavOnScroll();
    
    // Add scroll event listener with debounce for performance
    window.addEventListener('scroll', debounce(highlightNavOnScroll, 100));

    // ==============================
    // Scroll Animation Effects - Improved
    // ==============================
    function animateOnScroll() {
        const animElements = document.querySelectorAll(
            '.service-card, .about-image, .about-content, .about-features, .contact-form, .info-item, .review-card'
        );
        
        animElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            const triggerPoint = windowHeight * 0.8;
            
            if (elementTop < triggerPoint) {
                element.classList.add('animate');
                
                // Add staggered animation effect to child elements
                const children = element.querySelectorAll('.feature, .info-item-inner');
                children.forEach((child, index) => {
                    setTimeout(() => {
                        child.classList.add('animate');
                    }, 150 * index);
                });
            }
        });
    }
    
    // Initialize elements for animations
    const animElements = document.querySelectorAll(
        '.service-card, .about-image, .about-content, .about-features, .contact-form, .info-item, .review-card'
    );
    
    animElements.forEach(element => {
        element.classList.add('animate-ready');
        
        // Add staggered animation preparation to child elements
        const children = element.querySelectorAll('.feature, .info-item-inner');
        children.forEach(child => {
            child.classList.add('animate-ready');
        });
    });
    
    // Run initial animation with slight delay
    setTimeout(animateOnScroll, 300);
    
    // Add scroll listener for animations
    window.addEventListener('scroll', debounce(animateOnScroll, 100));

    // ==============================
    // Page Loading Performance
    // ==============================
    
    // Add page loaded class for transitions
    window.addEventListener('load', function() {
        document.body.classList.add('page-loaded');
        
        // Hide loader if exists
        const loader = document.querySelector('.page-loader');
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500);
        }
    });
    
    // Lazy load background images
    const lazyBackgrounds = document.querySelectorAll('.lazy-background');
    
    if ('IntersectionObserver' in window) {
        const lazyBackgroundObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const lazyBackground = entry.target;
                    const dataSrc = lazyBackground.getAttribute('data-background');
                    
                    if (dataSrc) {
                        lazyBackground.style.backgroundImage = `url(${dataSrc})`;
                        lazyBackgroundObserver.unobserve(lazyBackground);
                    }
                }
            });
        });
        
        lazyBackgrounds.forEach(function(lazyBackground) {
            lazyBackgroundObserver.observe(lazyBackground);
        });
    }
    
    // Add CSS class for animations if needed
    document.querySelector('.hero-content')?.classList.add('animated');
    
    // Log initialization complete
    console.log('Azramaternintyclinic- All scripts initialized successfully');
});

// ==============================
// Add a shake animation keyframe to the CSS
// ==============================
if (!document.getElementById('shake-animation-style')) {
    const style = document.createElement('style');
    style.id = 'shake-animation-style';
    style.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
            20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        .shake {
            animation: shake 0.6s cubic-bezier(.36,.07,.19,.97) both;
        }
    `;
    document.head.appendChild(style);
}




