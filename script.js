// Tunggu hingga DOM selesai dimuat
document.addEventListener('DOMContentLoaded', function() {
    
    // Deteksi jenis perangkat
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    const isTablet = /(iPad|tablet|playbook|silk)|(android(?!.*mobi))/i.test(navigator.userAgent);
    
    // ========================================
    // SMOOTH SCROLLING ANIMATION
    // ========================================
    initSmoothScrolling();
    
    // ========================================
    // FEATURE CARDS HOVER EFFECT (Desktop Only)
    // ========================================
    if (!isMobile) {
        initFeatureCardsHover();
    } else {
        initFeatureCardsTap();
    }
    
    // ========================================
    // DOWNLOAD BUTTONS ANIMATION
    // ========================================
    initDownloadButtons();
    
    // ========================================
    // SCROLL TO TOP BUTTON
    // ========================================
    initScrollToTop();
    
    // ========================================
    // TIMELINE ANIMATION
    // ========================================
    initTimelineAnimation();
    
    // ========================================
    // HIGHLIGHT BOX ANIMATION
    // ========================================
    initHighlightBoxAnimation();
    
    // ========================================
    // NAVIGATION PROGRESS BAR
    // ========================================
    initProgressBar();
    
    // ========================================
    // LOGO ROTATION ON SCROLL (Desktop Only)
    // ========================================
    if (!isMobile) {
        initLogoRotation();
    }
    
    // ========================================
    // MOBILE MENU OPTIMIZATION
    // ========================================
    if (isMobile) {
        initMobileOptimizations();
    }
    
    // ========================================
    // LAZY LOADING IMAGES (jika ada)
    // ========================================
    initLazyLoading();
    
});

// ========================================
// FUNGSI: Smooth Scrolling Animation
// ========================================
function initSmoothScrolling() {
    const sections = document.querySelectorAll('.section');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'all 0.6s ease-out';
        observer.observe(section);
    });
}

// ========================================
// FUNGSI: Feature Cards Hover Effect
// ========================================
function initFeatureCardsHover() {
    const featureCards = document.querySelectorAll('.feature-card');
    
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        // Tambahkan efek click
        card.addEventListener('click', function() {
            this.style.animation = 'pulse 0.5s ease';
            setTimeout(() => {
                this.style.animation = '';
            }, 500);
        });
    });
}

// ========================================
// FUNGSI: Download Buttons Animation
// ========================================
function initDownloadButtons() {
    const buttons = document.querySelectorAll('.download-button');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Efek klik
            this.style.transform = 'scale(0.95)';
            
            // Buat ripple effect
            createRipple(e, this);
            
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
        
        // Hover effect tambahan
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// ========================================
// FUNGSI: Create Ripple Effect
// ========================================
function createRipple(event, element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.style.position = 'absolute';
    ripple.style.borderRadius = '50%';
    ripple.style.background = 'rgba(255, 255, 255, 0.6)';
    ripple.style.transform = 'scale(0)';
    ripple.style.animation = 'ripple 0.6s ease-out';
    ripple.style.pointerEvents = 'none';
    
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// ========================================
// FUNGSI: Scroll to Top Button
// ========================================
function initScrollToTop() {
    // Buat tombol scroll to top
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '↑';
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(135deg, #d70a53 0%, #a80738 100%);
        color: white;
        border: none;
        font-size: 24px;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        box-shadow: 0 5px 15px rgba(215, 10, 83, 0.3);
        z-index: 1000;
    `;
    
    document.body.appendChild(scrollBtn);
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollBtn.style.opacity = '1';
            scrollBtn.style.visibility = 'visible';
        } else {
            scrollBtn.style.opacity = '0';
            scrollBtn.style.visibility = 'hidden';
        }
    });
    
    // Scroll to top when clicked
    scrollBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Hover effect
    scrollBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px) scale(1.1)';
        this.style.boxShadow = '0 8px 20px rgba(215, 10, 83, 0.4)';
    });
    
    scrollBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
        this.style.boxShadow = '0 5px 15px rgba(215, 10, 83, 0.3)';
    });
}

// ========================================
// FUNGSI: Timeline Animation
// ========================================
function initTimelineAnimation() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }, index * 100);
            }
        });
    }, {
        threshold: 0.3
    });
    
    timelineItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-30px)';
        item.style.transition = 'all 0.5s ease-out';
        observer.observe(item);
    });
}

// ========================================
// FUNGSI: Highlight Box Animation
// ========================================
function initHighlightBoxAnimation() {
    const highlightBoxes = document.querySelectorAll('.highlight-box');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'scale(1)';
            }
        });
    }, {
        threshold: 0.2
    });
    
    highlightBoxes.forEach(box => {
        box.style.opacity = '0';
        box.style.transform = 'scale(0.95)';
        box.style.transition = 'all 0.5s ease-out';
        observer.observe(box);
    });
}

// ========================================
// FUNGSI: Progress Bar
// ========================================
function initProgressBar() {
    // Buat progress bar element
    const progressBar = document.createElement('div');
    progressBar.className = 'progress-bar';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 4px;
        background: linear-gradient(90deg, #d70a53 0%, #a80738 100%);
        z-index: 9999;
        transition: width 0.1s ease;
        box-shadow: 0 2px 10px rgba(215, 10, 83, 0.5);
    `;
    
    document.body.appendChild(progressBar);
    
    // Update progress bar on scroll
    window.addEventListener('scroll', function() {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// ========================================
// FUNGSI: Logo Rotation on Scroll
// ========================================
function initLogoRotation() {
    const logo = document.querySelector('.logo-debian');
    
    if (logo) {
        let lastScrollTop = 0;
        
        window.addEventListener('scroll', function() {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            const rotation = scrollTop * 0.5; // Rotasi sesuai scroll
            
            logo.style.transform = `rotate(${rotation}deg)`;
            logo.style.transition = 'transform 0.3s ease-out';
            
            lastScrollTop = scrollTop;
        });
        
        // Hover effect pada logo
        logo.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1) rotate(360deg)';
            this.style.transition = 'transform 0.5s ease';
        });
        
        logo.addEventListener('mouseleave', function() {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            const rotation = scrollTop * 0.5;
            this.style.transform = `scale(1) rotate(${rotation}deg)`;
        });
    }
}

// ========================================
// FUNGSI: Steps Animation
// ========================================
const steps = document.querySelectorAll('.step');
if (steps.length > 0) {
    const stepObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }, index * 50);
            }
        });
    }, {
        threshold: 0.2
    });
    
    steps.forEach(step => {
        step.style.opacity = '0';
        step.style.transform = 'translateX(-20px)';
        step.style.transition = 'all 0.5s ease-out';
        stepObserver.observe(step);
    });
}

// ========================================
// FUNGSI: Add Keyboard Navigation
// ========================================
document.addEventListener('keydown', function(e) {
    // Press 'T' to scroll to top
    if (e.key === 't' || e.key === 'T') {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
    
    // Press 'B' to scroll to bottom
    if (e.key === 'b' || e.key === 'B') {
        window.scrollTo({
            top: document.body.scrollHeight,
            behavior: 'smooth'
        });
    }
});

// ========================================
// FUNGSI: Console Welcome Message
// ========================================
console.log('%c🌀 Debian Linux - UTS Sistem Operasi', 'color: #d70a53; font-size: 20px; font-weight: bold;');
console.log('%cMuhammad Khotibul Umam - NIM: 102240059', 'color: #666; font-size: 14px;');
console.log('%cInformatika IM24B - ITSNU Pekalongan', 'color: #666; font-size: 14px;');
console.log('%c\nKeyboard Shortcuts:', 'color: #d70a53; font-size: 16px; font-weight: bold; margin-top: 10px;');
console.log('%c- Press "T" to scroll to top', 'color: #444; font-size: 12px;');
console.log('%c- Press "B" to scroll to bottom', 'color: #444; font-size: 12px;');

// ========================================
// CSS ANIMATIONS (Add to style)
// ========================================
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes pulse {
        0%, 100% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.05);
        }
    }
    
    .scroll-to-top:active {
        transform: scale(0.9) !important;
    }
    
    /* Smooth scrolling untuk seluruh halaman */
    html {
        scroll-behavior: smooth;
    }
`;
document.head.appendChild(style);