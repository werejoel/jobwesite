/**
 * Custom JavaScript for index page.
 * This script handles various functionalities including:
 * - Navigation and scrolling effects
 * - Smooth scrolling for anchor links
 * - Navbar shrink effect on scroll
 * - Active navigation link highlighting
 * - Animations and effects for elements
 * - Carousel functionality for testimonials
 * - Form validation for booking and contact forms
 * - Back to top button functionality
 * - Enhanced dropdown behavior for mobile
 * - Modal functionality
 * - Preloader handling
 * 
 * @file index.js
 */
        // ===== NAVIGATION & SCROLLING =====
        document.addEventListener("DOMContentLoaded", function () {
            // Show loader initially
            const loaderOverlay = document.querySelector('.loader-overlay');
            window.addEventListener('load', function () {
                setTimeout(function () {
                    // Fade out the loader
                    if (loaderOverlay) {
                        loaderOverlay.classList.add('fade-out');
                    }
                    // Trigger animations on page elements
                    const animatedElements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .scale-in');

                    animatedElements.forEach(function (element) {
                        element.classList.add('visible');
                    });

                    // Add visible class to section titles
                    const sectionTitles = document.querySelectorAll('.section-title');
                    sectionTitles.forEach(function (title) {
                        title.classList.add('visible');
                    });

                    // Trigger reveal animations if you're using them
                    const revealElements = document.querySelectorAll('.reveal');
                    revealElements.forEach(function (element) {
                        element.classList.add('active');
                    });
                }, 800); 
            });

            // Scroll animations
            window.addEventListener('scroll', function () {
                // For elements that animate on scroll
                const reveals = document.querySelectorAll('.reveal');

                reveals.forEach(function (reveal) {
                    const windowHeight = window.innerHeight;
                    const elementTop = reveal.getBoundingClientRect().top;
                    const elementVisible = 150; // Adjust as needed

                    if (elementTop < windowHeight - elementVisible) {
                        reveal.classList.add('active');
                    }
                });
            });

            
            // Smooth scrolling for anchor links
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener("click", function (e) {
                    e.preventDefault();
                    const targetId = this.getAttribute("href");
                    if (targetId !== "#") {
                        const target = document.querySelector(targetId);
                        if (target) {
                            window.scrollTo({
                                top: target.offsetTop - 80,
                                behavior: "smooth"
                            });
                        }
                    }
                });
            });

            // Navbar shrink effect on scroll
            const navbar = document.querySelector(".navbar");
            window.addEventListener("scroll", function () {
                if (window.scrollY > 50) {
                    navbar.classList.add("navbar-shrink");
                } else {
                    navbar.classList.remove("navbar-shrink");
                }
            });

            // Active navigation highlighting
            function updateActiveNavLink() {
                const scrollPosition = window.scrollY + 100;

                // Get all sections with IDs
                const sections = document.querySelectorAll("section[id], header[id]");

                sections.forEach(section => {
                    const sectionTop = section.offsetTop;
                    const sectionHeight = section.offsetHeight;
                    const sectionId = section.getAttribute("id");

                    if (sectionId && scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                        // Remove active class from all nav links
                        document.querySelectorAll('.navbar .nav-link').forEach(link => {
                            link.classList.remove('active');
                        });

                        // Add active class to corresponding nav link
                        const activeLink = document.querySelector(`.navbar .nav-link[href="#${sectionId}"]`);
                        if (activeLink) {
                            activeLink.classList.add('active');
                        }
                    }
                });
            }

            // Call on load and scroll
            updateActiveNavLink();
            window.addEventListener('scroll', updateActiveNavLink);

            // ===== ANIMATIONS & EFFECTS =====
            const fadeElements = document.querySelectorAll(".fade-in");
            const observer = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("fade-in-visible");
                    }
                });
            }, { threshold: 0.2 });

            fadeElements.forEach(element => observer.observe(element));
            // Add fade-in class to key elements if not already present
            const elementsToAnimate = document.querySelectorAll('.section-title, .card, .testimonial-item, .about-preview, .cta');
            elementsToAnimate.forEach(element => {
                if (!element.classList.contains('fade-in')) {
                    element.classList.add('fade-in');
                    observer.observe(element);
                }
            });

            // ===== CAROUSEL FUNCTIONALITY =====
            const testimonialCarousel = document.getElementById('testimonialCarousel');
            if (testimonialCarousel && typeof bootstrap !== 'undefined') {
                const carousel = new bootstrap.Carousel(testimonialCarousel, {
                    interval: 5000, 
                    wrap: true,     
                    keyboard: true, 
                    pause: 'hover' 
                });

                // Add swipe functionality for mobile
                let touchStartX = 0;
                let touchEndX = 0;

                testimonialCarousel.addEventListener('touchstart', function (e) {
                    touchStartX = e.changedTouches[0].screenX;
                }, false);

                testimonialCarousel.addEventListener('touchend', function (e) {
                    touchEndX = e.changedTouches[0].screenX;
                    handleSwipe();
                }, false);

                function handleSwipe() {
                    if (touchEndX < touchStartX - 50) {
                        // Swipe left - next slide
                        carousel.next();
                    }
                    if (touchEndX > touchStartX + 50) {
                        // Swipe right - previous slide
                        carousel.prev();
                    }
                }
            }

            // ===== FORM VALIDATION =====
            const bookingForm = document.getElementById('bookingForm');
            if (bookingForm) {
                bookingForm.addEventListener('submit', function (e) {
                    // Get form fields
                    const name = document.getElementById('name');
                    const email = document.getElementById('email');
                    const phone = document.getElementById('phone');
                    const service = document.getElementById('service');
                    const date = document.getElementById('appointmentDate');

                    let isValid = true;

                    // Simple validation
                    if (!name.value.trim()) {
                        markInvalid(name, 'Please enter your name');
                        isValid = false;
                    } else {
                        markValid(name);
                    }

                    if (!email.value.trim()) {
                        markInvalid(email, 'Please enter your email');
                        isValid = false;
                    } else if (!validateEmail(email.value)) {
                        markInvalid(email, 'Please enter a valid email address');
                        isValid = false;
                    } else {
                        markValid(email);
                    }

                    if (!phone.value.trim()) {
                        markInvalid(phone, 'Please enter your phone number');
                        isValid = false;
                    } else {
                        markValid(phone);
                    }

                    if (service && service.value === '') {
                        markInvalid(service, 'Please select a service');
                        isValid = false;
                    } else if (service) {
                        markValid(service);
                    }

                    if (date && !date.value) {
                        markInvalid(date, 'Please select a date');
                        isValid = false;
                    } else if (date) {
                        markValid(date);
                    }

                    if (!isValid) {
                        e.preventDefault();
                    }
                });

                // Helper functions for form validation
                function markInvalid(field, message) {
                    field.classList.add('is-invalid');

                    // Create or update feedback message
                    let feedback = field.nextElementSibling;
                    if (!feedback || !feedback.classList.contains('invalid-feedback')) {
                        feedback = document.createElement('div');
                        feedback.className = 'invalid-feedback';
                        field.parentNode.insertBefore(feedback, field.nextSibling);
                    }
                    feedback.textContent = message;
                }

                function markValid(field) {
                    field.classList.remove('is-invalid');
                    field.classList.add('is-valid');
                }

                function validateEmail(email) {
                    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
                    return re.test(String(email).toLowerCase());
                }
            }

            // Contact form validation
            const contactForm = document.getElementById('contactForm');
            if (contactForm) {
                contactForm.addEventListener('submit', function (e) {
                    // Similar validation logic to booking form
                    // ...
                });
            }

            // ===== BACK TO TOP BUTTON =====
            const backToTopBtn = document.createElement('button');
            backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
            backToTopBtn.className = 'back-to-top-btn';
            backToTopBtn.setAttribute('aria-label', 'Back to top');
            document.body.appendChild(backToTopBtn);

            // Show/hide back-to-top button based on scroll position
            window.addEventListener('scroll', function () {
                if (window.scrollY > 300) {
                    backToTopBtn.classList.add('show');
                } else {
                    backToTopBtn.classList.remove('show');
                }
            });

            // Scroll to top when clicked
            backToTopBtn.addEventListener('click', function () {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });

            // ===== DROPDOWN FUNCTIONALITY =====
            // Enhance dropdown behavior for mobile
            const dropdownToggle = document.querySelectorAll('.dropdown-toggle');

            dropdownToggle.forEach(toggle => {
                toggle.addEventListener('click', function (e) {
                    if (window.innerWidth < 992) {
                        e.preventDefault();
                        e.stopPropagation();

                        const dropdown = this.nextElementSibling;
                        if (dropdown.classList.contains('show')) {
                            dropdown.classList.remove('show');
                        } else {
                            // Close other open dropdowns
                            document.querySelectorAll('.dropdown-menu.show').forEach(menu => {
                                if (menu !== dropdown) {
                                    menu.classList.remove('show');
                                }
                            });
                            dropdown.classList.add('show');
                        }
                    }
                });
            });

            // Close dropdowns when clicking outside
            document.addEventListener('click', function (e) {
                if (!e.target.closest('.dropdown')) {
                    document.querySelectorAll('.dropdown-menu.show').forEach(menu => {
                        menu.classList.remove('show');
                    });
                }
            });

            // ===== MODAL FUNCTIONALITY =====
            // Handle any modals that might be added
            const modalTriggers = document.querySelectorAll('[data-bs-toggle="modal"]');

            modalTriggers.forEach(trigger => {
                trigger.addEventListener('click', function () {
                    const target = this.getAttribute('data-bs-target');
                    const modal = document.querySelector(target);
                    if (modal && typeof bootstrap !== 'undefined') {
                        const bsModal = new bootstrap.Modal(modal);
                        bsModal.show();
                    }
                });
            });

            // ===== PRELOADER =====
            // Remove preloader if it exists
            const preloader = document.querySelector('.preloader');
            if (preloader) {
                window.addEventListener('load', function () {
                    preloader.classList.add('preloader-hide');
                    setTimeout(function () {
                        preloader.style.display = 'none';
                    }, 600);
                });
            }
            else {
                // Create a simple preloader
                const newPreloader = document.createElement('div');
                newPreloader.className = 'preloader';
                newPreloader.innerHTML = '<div class="spinner-border text-primary" role="status"><span class="visually-hidden">Loading...</span></div>';
                document.body.prepend(newPreloader);

                setTimeout(function () {
                    newPreloader.classList.add('preloader-hide');
                    setTimeout(function () {
                        newPreloader.style.display = 'none';
                    }, 600);
                }, 800);
            }
        });
   