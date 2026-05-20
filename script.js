/**
 * ============================================
 * GATDET PETER - GOSPEL ARTIST MINISTRY WEBSITE
 * Main JavaScript File
 * Version: 4.0 - Fully Organized
 * 
 * TABLE OF CONTENTS:
 * 1. WAIT FOR DOM & UTILITIES
 * 2. LIBRARY INITIALIZATIONS (AOS, Typed.js)
 * 3. NAVIGATION (Desktop & Mobile Menu)
 * 4. ANIMATIONS (Counters, Scroll Effects)
 * 5. CAROUSELS (Swiper - Videos & Testimonials)
 * 6. MEDIA PLAYERS (Video & Audio)
 * 7. PORTFOLIO (Filters & Lightbox)
 * 8. EVENTS (Reminders & Toast)
 * 9. FORMS (Contact & Newsletter)
 * 10. SCROLL EFFECTS (Smooth Scroll, Scroll Spy, Back to Top)
 * 11. UTILITIES (Lazy Loading, Hero Background)
 * 12. CONSOLE LOG
 * ============================================
 */

// ==================== 1. WAIT FOR DOM & UTILITIES ====================
(function() {
    'use strict';
    
    // Check if DOM is already loaded
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
    // Global toast function (accessible from onclick)
    window.showToast = function(message, type = 'success') {
        const existingToast = document.querySelector('.toast-notification');
        if (existingToast) existingToast.remove();
        
        const toast = document.createElement('div');
        toast.className = `toast-notification toast-${type}`;
        
        let icon = 'fa-check-circle';
        if (type === 'error') icon = 'fa-exclamation-circle';
        if (type === 'info') icon = 'fa-info-circle';
        
        toast.innerHTML = `<i class="fas ${icon}"></i> ${message}`;
        toast.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            background: linear-gradient(135deg, #ffd700, #ffed4e);
            color: #1a1a2e;
            padding: 14px 24px;
            border-radius: 50px;
            font-weight: 600;
            z-index: 10000;
            display: flex;
            align-items: center;
            gap: 10px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.2);
            animation: slideInRight 0.3s ease;
            font-size: 0.9rem;
        `;
        
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    };
    
    // Main initialization function
    function init() {
        console.log('✅ Gatdet Peter Website Loaded Successfully!');
        console.log('🎵 Gospel Artist Portfolio - Built with ❤️');
        
        // Initialize all modules
        initAOS();
        initTypedJS();
        initMobileMenu();
        initHeaderScroll();
        initSwiperCarousels();
        initVideoPlayers();
        initAudioPlayers();
        initCounters();
        initPortfolioFilters();
        initPortfolioLightbox();
        initEventReminders();
        initContactForm();
        initContactCopy();
        initNewsletterForm();
        initBackToTop();
        initSmoothScroll();
        initScrollSpy();
        initLazyLoading();
        initTrustIndicators();
        initFooterAnimations();
        fixHeroBackground();
    }
    
    // ==================== 2. LIBRARY INITIALIZATIONS ====================
    
    function initAOS() {
        if (typeof AOS !== 'undefined') {
            AOS.init({
                duration: 800,
                once: true,
                offset: 100,
                easing: 'ease-in-out',
                disable: window.innerWidth < 768 ? 'phone' : false
            });
        } else {
            console.warn('⚠️ AOS library not loaded');
        }
    }
    
    function initTypedJS() {
        const typedElement = document.getElementById('typed-text');
        if (typedElement && typeof Typed !== 'undefined') {
            new Typed('#typed-text', {
                strings: [
                    'Worship Leader ✝',
                    'Gospel Artist 🎵',
                    'Award Winner 🏆',
                    'Spirit-Filled Minstrel 🙌',
                    'Psalmist 🎹'
                ],
                typeSpeed: 60,
                backSpeed: 40,
                backDelay: 2000,
                loop: true,
                cursorChar: '|',
                smartBackspace: true
            });
        } else if (typedElement) {
            console.warn('⚠️ Typed.js library not loaded');
        }
    }
    
    // ==================== 3. NAVIGATION ====================
    
   function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    const body = document.body;
    
    if (!hamburger || !mobileMenu) return;
    
    function openMenu() {
        hamburger.classList.add('active');
        hamburger.setAttribute('aria-expanded', 'true');
        mobileMenu.classList.add('active');
        body.classList.add('menu-open');
        body.style.overflow = 'hidden';
    }
    
    function closeMenu() {
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        mobileMenu.classList.remove('active');
        body.classList.remove('menu-open');
        body.style.overflow = '';
    }
    
    hamburger.addEventListener('click', () => {
        if (mobileMenu.classList.contains('active')) {
            closeMenu();
        } else {
            openMenu();
        }
    });
    
    // Close button
    const closeBtn = document.getElementById('close-menu');
    if (closeBtn) closeBtn.addEventListener('click', closeMenu);
    
    // Close on link click
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', closeMenu);
    });
    
    // Close on outside tap
    mobileMenu.addEventListener('click', (e) => {
        if (e.target === mobileMenu) {
            closeMenu();
        }
    });
    
    // Close on ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenu.classList.contains('active')) closeMenu();
    });
}

function initHeaderScroll() {
    const nav = document.querySelector('.nav-container');
    if (!nav) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });
}

    // ==================== 4. ANIMATIONS ====================
    
    function initCounters() {
        const counters = document.querySelectorAll('.stat-number[data-count]');
        if (!counters.length) return;
        
        const animateCounter = (counter) => {
            const target = parseInt(counter.getAttribute('data-count'));
            if (isNaN(target)) return;
            
            let current = 0;
            const increment = target / 60;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    counter.innerText = target.toLocaleString();
                    clearInterval(timer);
                } else {
                    counter.innerText = Math.floor(current).toLocaleString();
                }
            }, 33);
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    observer.unobserve(entry.target);
                    
                    // Animate progress bar
                    const progressBar = entry.target.closest('.stat-card')?.querySelector('.progress-bar');
                    if (progressBar) {
                        const target = parseInt(entry.target.getAttribute('data-count'));
                        const width = Math.min((target / 15000) * 100, 100);
                        setTimeout(() => {
                            progressBar.style.width = `${width}%`;
                        }, 100);
                    }
                }
            });
        }, { threshold: 0.3 });
        
        counters.forEach(counter => observer.observe(counter));
    }
    
    function initTrustIndicators() {
        const trustItems = document.querySelectorAll('.trust-item');
        if (!trustItems.length) return;
        
        trustItems.forEach(item => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            item.style.transition = 'all 0.5s ease';
        });
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        
        trustItems.forEach(item => observer.observe(item));
    }
    
    function initFooterAnimations() {
        const footerElements = document.querySelectorAll('.footer-brand, .footer-links, .footer-bottom');
        if (!footerElements.length) return;
        
        footerElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'all 0.6s ease';
        });
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        
        footerElements.forEach(el => observer.observe(el));
    }
    
    // ==================== 5. CAROUSELS (SWIPER) ====================
    
    function initSwiperCarousels() {
        if (typeof Swiper === 'undefined') {
            console.warn('⚠️ Swiper library not loaded');
            return;
        }
        
        // Video Swiper
        const videoSwiperEl = document.querySelector('.videoSwiper');
        if (videoSwiperEl) {
            new Swiper('.videoSwiper', {
                slidesPerView: 1,
                spaceBetween: 20,
                loop: true,
                autoplay: { delay: 5000, disableOnInteraction: false },
                pagination: { el: '.video-pagination', clickable: true },
                navigation: { nextEl: '.video-button-next', prevEl: '.video-button-prev' },
                breakpoints: {
                    640: { slidesPerView: 1.5, spaceBetween: 20 },
                    768: { slidesPerView: 2, spaceBetween: 25 },
                    1024: { slidesPerView: 3, spaceBetween: 30 }
                }
            });
        }
        
        // Testimonial Swiper
        const testimonialSwiperEl = document.querySelector('.testimonialSwiper');
        if (testimonialSwiperEl) {
            const testimonialSwiper = new Swiper('.testimonialSwiper', {
                slidesPerView: 1,
                spaceBetween: 30,
                loop: true,
                autoplay: { delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true },
                pagination: { el: '.testimonial-pagination', clickable: true, dynamicBullets: true },
                navigation: { nextEl: '.testimonial-button-next', prevEl: '.testimonial-button-prev' },
                breakpoints: {
                    768: { slidesPerView: 2, spaceBetween: 25 },
                    1024: { slidesPerView: 3, spaceBetween: 30 }
                },
                grabCursor: true,
                keyboard: { enabled: true }
            });
            
            // Pause on hover
            const container = document.querySelector('.testimonialSwiper');
            if (container) {
                container.addEventListener('mouseenter', () => testimonialSwiper.autoplay.stop());
                container.addEventListener('mouseleave', () => testimonialSwiper.autoplay.start());
            }
        }
    }
    
    // ==================== 6. MEDIA PLAYERS ====================
    
    function initVideoPlayers() {
        const videoWrappers = document.querySelectorAll('.video-wrapper');
        
        videoWrappers.forEach(wrapper => {
            wrapper.addEventListener('click', function(e) {
                e.stopPropagation();
                if (this.querySelector('iframe')) return;
                
                const videoId = this.getAttribute('data-video-id');
                if (!videoId) return;
                
                const videoTitle = this.querySelector('.video-title')?.innerText || 'YouTube Video';
                
                const iframe = document.createElement('iframe');
                iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`;
                iframe.title = videoTitle;
                iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
                iframe.allowFullscreen = true;
                iframe.style.cssText = `
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    border-radius: 16px;
                    border: none;
                `;
                
                const thumbnail = this.querySelector('.video-thumbnail');
                const playBtn = this.querySelector('.play-button');
                const videoInfo = this.querySelector('.video-info');
                
                if (thumbnail) thumbnail.style.opacity = '0';
                if (playBtn) playBtn.style.opacity = '0';
                if (videoInfo) videoInfo.style.opacity = '0';
                
                this.appendChild(iframe);
            });
        });
    }
    
    function initAudioPlayers() {
        const audioPlayers = document.querySelectorAll('.audio-player');
        
        audioPlayers.forEach(player => {
            player.addEventListener('play', function() {
                audioPlayers.forEach(other => {
                    if (other !== this && !other.paused) {
                        other.pause();
                    }
                });
            });
        });
    }
    
    // Global audio functions
    window.playTrack = function(button) {
        const trackCard = button.closest('.track-card');
        const audio = trackCard?.querySelector('.audio-player');
        if (!audio) return;
        
        document.querySelectorAll('.audio-player').forEach(player => {
            if (player !== audio && !player.paused) {
                player.pause();
            }
        });
        
        if (audio.paused) {
            audio.play();
            button.innerHTML = '<i class="fas fa-pause-circle"></i> Pause';
        } else {
            audio.pause();
            button.innerHTML = '<i class="fas fa-play-circle"></i> Play';
        }
        
        audio.onended = () => {
            button.innerHTML = '<i class="fas fa-play-circle"></i> Play';
        };
    };
    
    window.openStreaming = function() {
        window.open('https://audiomack.com/gatdet-peter', '_blank');
    };
    
    // ==================== 7. PORTFOLIO ====================
    
    function initPortfolioFilters() {
        const filterBtns = document.querySelectorAll('.filter-btn');
        const portfolioItems = document.querySelectorAll('.portfolio-item');
        
        if (!filterBtns.length) return;
        
        filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                filterBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                
                const filterValue = this.getAttribute('data-filter');
                
                portfolioItems.forEach(item => {
                    if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 10);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.8)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }
    
    function initPortfolioLightbox() {
        const portfolioItems = document.querySelectorAll('.portfolio-item');
        
        window.createLightbox = function(src, alt) {
            const existing = document.querySelector('.lightbox-modal');
            if (existing) existing.remove();
            
            const modal = document.createElement('div');
            modal.className = 'lightbox-modal';
            modal.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0,0,0,0.95);
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                opacity: 0;
                transition: opacity 0.3s ease;
            `;
            modal.innerHTML = `
                <img src="${src}" alt="${alt}" style="max-width: 90%; max-height: 90%; object-fit: contain;">
                <div class="lightbox-close" style="
                    position: absolute;
                    top: 20px;
                    right: 20px;
                    color: #ffd700;
                    font-size: 40px;
                    cursor: pointer;
                    font-family: Arial, sans-serif;
                ">×</div>
            `;
            document.body.appendChild(modal);
            
            setTimeout(() => { modal.style.opacity = '1'; }, 10);
            
            modal.addEventListener('click', (e) => {
                if (e.target === modal || e.target.classList.contains('lightbox-close')) {
                    modal.style.opacity = '0';
                    setTimeout(() => modal.remove(), 300);
                }
            });
        };
        
        portfolioItems.forEach(item => {
            item.addEventListener('click', function(e) {
                if (e.target.closest('.filter-btn')) return;
                const img = this.querySelector('img');
                if (img && img.src) {
                    window.createLightbox(img.src, img.alt || 'Gallery image');
                }
            });
        });
    }
    
    // ==================== 8. EVENTS ====================
    
    function initEventReminders() {
        window.setReminder = function(eventName, eventDate) {
            const reminderDate = new Date(eventDate);
            const formattedDate = reminderDate.toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
            });
            
            const reminders = JSON.parse(localStorage.getItem('eventReminders') || '[]');
            reminders.push({ name: eventName, date: eventDate, timestamp: Date.now() });
            localStorage.setItem('eventReminders', JSON.stringify(reminders.slice(-10)));
            
            window.showToast(`✅ Reminder set for ${eventName} on ${formattedDate}`, 'success');
        };
    }
    
    // ==================== 9. FORMS ====================
    
    function initContactForm() {
        const contactForm = document.getElementById('demo-contact');
        if (!contactForm) return;
        
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = this.querySelector('#name')?.value || '';
            const email = this.querySelector('#email')?.value || '';
            const message = this.querySelector('#message')?.value || '';
            
            if (name && email && message) {
                window.showToast(`✨ Thank you ${name}! Your message has been sent.`, 'success');
                this.reset();
            } else {
                window.showToast('⚠️ Please fill in all fields before sending.', 'error');
            }
        });
    }
    
    function initContactCopy() {
        const contactItems = document.querySelectorAll('.contact-info-items .info-item, .contact-info-footer ul li');
        
        contactItems.forEach(item => {
            item.addEventListener('click', function() {
                const textElement = this.querySelector('.info-content p') || this;
                let text = textElement?.innerText || '';
                text = text.replace(/[^\w\s@+.-]/g, '').trim();
                
                if (text) {
                    navigator.clipboard.writeText(text).then(() => {
                        window.showToast(`📋 Copied: ${text}`, 'success');
                    }).catch(() => {
                        window.showToast('⚠️ Could not copy to clipboard', 'error');
                    });
                }
            });
        });
    }
    
    function initNewsletterForm() {
        const newsletterForm = document.querySelector('#newsletter-form, .newsletter-form');
        if (!newsletterForm) return;
        
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput?.value || '';
            
            if (email && email.includes('@')) {
                window.showToast(`📧 Subscribed with ${email}! Thank you.`, 'success');
                emailInput.value = '';
            } else {
                window.showToast('⚠️ Please enter a valid email address.', 'error');
            }
        });
    }
    
    // ==================== 10. SCROLL EFFECTS ====================
    
    function initSmoothScroll() {
        const links = document.querySelectorAll('a[href^="#"]:not([href="#"])');
        
        links.forEach(link => {
            link.addEventListener('click', function(e) {
                const hash = this.getAttribute('href');
                if (!hash || hash === '#') return;
                
                const target = document.querySelector(hash);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    history.pushState(null, null, hash);
                }
            });
        });
    }
    
    function initScrollSpy() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        
        if (!sections.length || !navLinks.length) return;
        
        window.addEventListener('scroll', () => {
            let current = '';
            const scrollPos = window.scrollY + 150;
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionBottom = sectionTop + section.offsetHeight;
                
                if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
                    current = section.getAttribute('id');
                }
            });
            
            navLinks.forEach(link => {
                link.classList.remove('active');
                const href = link.getAttribute('href');
                if (href === `#${current}`) {
                    link.classList.add('active');
                }
            });
        });
    }
    
    function initBackToTop() {
        const backBtn = document.getElementById('backToTop');
        if (!backBtn) return;
        
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backBtn.style.opacity = '1';
                backBtn.style.visibility = 'visible';
            } else {
                backBtn.style.opacity = '0';
                backBtn.style.visibility = 'hidden';
            }
        });
        
        backBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
    
    // ==================== 11. UTILITIES ====================
    
    function initLazyLoading() {
        const images = document.querySelectorAll('img:not([loading])');
        images.forEach(img => {
            img.setAttribute('loading', 'lazy');
        });
    }
    
    function fixHeroBackground() {
        const hero = document.querySelector('.hero');
        if (!hero) return;
        
        const handleResize = () => {
            if (window.innerWidth <= 768) {
                hero.style.backgroundAttachment = 'scroll';
            } else {
                hero.style.backgroundAttachment = 'fixed';
            }
        };
        
        handleResize();
        window.addEventListener('resize', handleResize);
    }
    
    // ==================== 12. ADD TOAST ANIMATIONS STYLES ====================
    const toastStyles = document.createElement('style');
    toastStyles.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(toastStyles);
    
})();