document.addEventListener('DOMContentLoaded', function() {
    
    const mobileMenuToggle = document.createElement('button');
    mobileMenuToggle.className = 'mobile-menu-toggle';
    mobileMenuToggle.innerHTML = '<span></span><span></span><span></span>';
    
    const navContainer = document.querySelector('.nav-container');
    const navLinks = document.querySelector('.nav-links');
    navContainer.insertBefore(mobileMenuToggle, navLinks);
    
    const mobileStyles = document.createElement('style');
    mobileStyles.textContent = `
        .mobile-menu-toggle {
            display: none;
            flex-direction: column;
            cursor: pointer;
            background: none;
            border: none;
            padding: 5px;
        }
        
        .mobile-menu-toggle span {
            width: 25px;
            height: 3px;
            background: var(--light-color);
            margin: 3px 0;
            transition: 0.3s;
            border-radius: 2px;
        }
        
        .mobile-menu-toggle.active span:nth-child(1) {
            transform: rotate(-45deg) translate(-5px, 6px);
        }
        
        .mobile-menu-toggle.active span:nth-child(2) {
            opacity: 0;
        }
        
        .mobile-menu-toggle.active span:nth-child(3) {
            transform: rotate(45deg) translate(-5px, -6px);
        }
        
        .nav-links.active {
            color: var(--light-color);
        }
        
        .scroll-to-top {
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 60px;
            height: 60px;
            background: var(--gradient-primary);
            border: none;
            border-radius: 50%;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.5rem;
            color: white;
            opacity: 0;
            transform: translateY(100px);
            transition: all 0.3s ease;
            z-index: 999;
            box-shadow: 0 5px 15px rgba(255, 71, 87, 0.4);
        }
        
        .scroll-to-top.show {
            opacity: 1;
            transform: translateY(0);
        }
        
        .scroll-to-top:hover {
            transform: translateY(-5px) scale(1.1);
            box-shadow: var(--shadow-glow);
        }
        
        @media (max-width: 768px) {
            .mobile-menu-toggle {
                display: flex;
            }
            
            .nav-links {
                position: fixed;
                top: 80px;
                right: -100%;
                width: 300px;
                height: calc(100vh - 80px);
                background: rgba(28, 28, 46, 0.98);
                flex-direction: column;
                justify-content: flex-start;
                align-items: center;
                gap: 2rem;
                padding: 3rem 0;
                transition: right 0.3s ease;
            }
            
            .nav-links.active {
                right: 0;
            }
            
            .nav-links a {
                padding: 15px 30px;
                font-size: 1.2rem;
                width: 80%;
                text-align: center;
            }
        }
        
        .section-animate {
            opacity: 0;
            transform: translateY(50px);
            transition: all 0.8s ease;
        }
        
        .section-animate.animate {
            opacity: 1;
            transform: translateY(0);
        }
        
        .grid-item-animate {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s ease;
        }
        
        .grid-item-animate.animate {
            opacity: 1;
            transform: translateY(0);
        }
        
        .nav-links a.active {
            background: var(--gradient-primary);
            color: var(--light-color);
            transform: translateY(-3px);
            box-shadow: var(--shadow-glow);
        }
        
        .nav-links a.active::before {
            left: 0;
        }
        
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
        
        @keyframes trailFade {
            0% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
            100% { opacity: 0; transform: translate(-50%, -50%) scale(0.3); }
        }
    `;
    document.head.appendChild(mobileStyles);
    
    mobileMenuToggle.addEventListener('click', function() {
        this.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    const navLinkItems = document.querySelectorAll('.nav-links a');
    navLinkItems.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenuToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.innerHTML = '↑';
    scrollToTopBtn.id = 'scrollToTop';
    document.body.appendChild(scrollToTopBtn);

    navLinkItems.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    window.addEventListener('scroll', function() {
        const scrollY = window.scrollY;
        
        if (scrollY > 300) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }

        updateActiveNavLink();
    });

    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollY = window.scrollY + 100;

        navLinkItems.forEach(link => link.classList.remove('active'));

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop;
            const sectionId = section.getAttribute('id');

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                const correspondingNavLink = document.querySelector(`a[href="#${sectionId}"]`);
                if (correspondingNavLink) {
                    correspondingNavLink.classList.add('active');
                }
            }
        });
    }

    const sectionTitles = document.querySelectorAll('.section-title');
    const aboutContent = document.querySelector('.about-content');
    const missionContent = document.querySelector('.mission-content');
    const gridContents = document.querySelectorAll('.grid-content');
    const gridItems = document.querySelectorAll('.grid-item');

    sectionTitles.forEach(title => title.classList.add('section-animate'));
    if (aboutContent) aboutContent.classList.add('section-animate');
    if (missionContent) missionContent.classList.add('section-animate');
    gridContents.forEach(grid => grid.classList.add('section-animate'));
    gridItems.forEach(item => item.classList.add('grid-item-animate'));

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                
                if (entry.target.classList.contains('grid-content')) {
                    const items = entry.target.querySelectorAll('.grid-item-animate');
                    items.forEach((item, index) => {
                        setTimeout(() => {
                            item.classList.add('animate');
                        }, index * 200);
                    });
                }
            }
        });
    }, observerOptions);

    const animateElements = document.querySelectorAll('.section-animate');
    animateElements.forEach(el => observer.observe(el));

    window.addEventListener('scroll', function() {
        const scrolled = window.scrollY;
        const hero = document.querySelector('.hero');
        const heroContent = document.querySelector('.hero-content');
        
        if (hero && scrolled < hero.offsetHeight) {
            heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });

    gridItems.forEach(item => {
        item.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });

    function typeWriter(element, text, speed = 100) {
        let i = 0;
        element.innerHTML = '';
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        type();
    }

    setTimeout(() => {
        const heroTitle = document.querySelector('.hero h1');
        if (heroTitle) {
            const originalText = heroTitle.textContent;
            typeWriter(heroTitle, originalText, 100);
        }
    }, 500);

    navLinkItems.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.filter = 'brightness(1.2)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.filter = '';
        });
    });

    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('error', function() {
            this.style.background = 'linear-gradient(45deg, #ff4757, #ff6b7d)';
            this.style.display = 'flex';
            this.style.alignItems = 'center';
            this.style.justifyContent = 'center';
            this.style.fontSize = '1.2rem';
            this.style.fontWeight = 'bold';
            this.style.color = 'white';
            this.alt = 'Image Loading...';
        });
    });

    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            navLinks.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
        }
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            navLinks.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
        }
        
        if (e.key === 'ArrowUp' && e.ctrlKey) {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });

    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.opacity = '0';
        heroContent.style.transform = 'translateY(50px)';
        heroContent.style.transition = 'all 1s ease';
        
        setTimeout(() => {
            heroContent.style.opacity = '1';
            heroContent.style.transform = 'translateY(0)';
        }, 300);
    }

    let ticking = false;
    function optimizedScrollHandler() {
        if (!ticking) {
            requestAnimationFrame(function() {
                ticking = false;
            });
            ticking = true;
        }
    }

    window.addEventListener('scroll', optimizedScrollHandler);

    if (window.innerWidth > 768) {
        const trail = [];
        const maxTrailLength = 15;

        document.addEventListener('mousemove', function(e) {
            trail.push({ x: e.clientX, y: e.clientY, time: Date.now() });
            
            if (trail.length > maxTrailLength) {
                trail.shift();
            }

            document.querySelectorAll('.cursor-trail').forEach(el => {
                if (Date.now() - el.dataset.time > 1000) {
                    el.remove();
                }
            });

            const trailElement = document.createElement('div');
            trailElement.className = 'cursor-trail';
            trailElement.dataset.time = Date.now();
            trailElement.style.cssText = `
                position: fixed;
                top: ${e.clientY}px;
                left: ${e.clientX}px;
                width: 8px;
                height: 8px;
                background: rgba(255, 71, 87, 0.6);
                border-radius: 50%;
                pointer-events: none;
                z-index: 9998;
                transform: translate(-50%, -50%);
                animation: trailFade 0.8s ease-out forwards;
            `;
            
            document.body.appendChild(trailElement);
            
            setTimeout(() => {
                if (trailElement.parentNode) {
                    trailElement.remove();
                }
            }, 800);
        });
    }

    const loadingScreen = document.createElement('div');
    loadingScreen.className = 'loading';
    loadingScreen.innerHTML = '<div class="spinner"></div>';
    loadingScreen.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: var(--gradient-dark);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        transition: opacity 0.5s ease;
    `;
    
    const spinner = loadingScreen.querySelector('.spinner');
    spinner.style.cssText = `
        width: 60px;
        height: 60px;
        border: 4px solid rgba(255, 71, 87, 0.3);
        border-top: 4px solid var(--primary-color);
        border-radius: 50%;
        animation: spin 1s linear infinite;
    `;
    
    document.body.appendChild(loadingScreen);
    
    setTimeout(() => {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.remove();
        }, 500);
    }, 1500);

    images.forEach(img => {
        const placeholder = document.createElement('div');
        placeholder.style.cssText = `
            width: 100%;
            height: 100%;
            background: linear-gradient(45deg, #ff4757, #ff6b7d);
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-weight: bold;
            border-radius: inherit;
        `;
        placeholder.textContent = 'Loading...';
        
        img.addEventListener('load', function() {
            if (placeholder.parentNode) {
                placeholder.remove();
            }
        });
        
        img.addEventListener('error', function() {
            this.style.display = 'none';
            if (!placeholder.parentNode) {
                this.parentNode.appendChild(placeholder);
                placeholder.textContent = 'Image Unavailable';
            }
        });
    });

    const logo = document.querySelector('.logo');
    if (logo) {
        logo.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        logo.style.cursor = 'pointer';
    }

    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'all 0.8s ease';
        
        setTimeout(() => {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }, 200 * index);
    });

    const clickableElements = document.querySelectorAll('a, button, .grid-item');
    clickableElements.forEach(element => {
        element.addEventListener('mousedown', function() {
            this.style.transform = 'scale(0.98)';
        });
        
        element.addEventListener('mouseup', function() {
            this.style.transform = '';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });

    let lastScrollY = window.scrollY;
    window.addEventListener('scroll', function() {
        const currentScrollY = window.scrollY;
        const navbar = document.querySelector('nav');
        
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollY = currentScrollY;
    });
});

function smoothScrollTo(target, duration = 1000) {
    const targetElement = typeof target === 'string' ? document.querySelector(target) : target;
    if (!targetElement) return;
    
    const targetPosition = targetElement.offsetTop - 80;
    const startPosition = window.scrollY;
    const distance = targetPosition - startPosition;
    let startTime = null;

    function animation(currentTime) {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const run = easeInOutQuad(timeElapsed, startPosition, distance, duration);
        window.scrollTo(0, run);
        if (timeElapsed < duration) requestAnimationFrame(animation);
    }

    function easeInOutQuad(t, b, c, d) {
        t /= d / 2;
        if (t < 1) return c / 2 * t * t + b;
        t--;
        return -c / 2 * (t * (t - 2) - 1) + b;
    }

    requestAnimationFrame(animation);
}

window.addEventListener('error', function(e) {
    console.warn('Script error handled:', e.error);
});

window.addEventListener('load', function() {
    console.log('Page fully loaded in:', performance.now(), 'ms');
});

/*
    <script>
        document.addEventListener('DOMContentLoaded', function() {
            
            const mobileMenuToggle = document.createElement('button');
            mobileMenuToggle.className = 'mobile-menu-toggle';
            mobileMenuToggle.innerHTML = '<span></span><span></span><span></span>';
            
            const navContainer = document.querySelector('.nav-container');
            const navLinks = document.querySelector('.nav-links');
            navContainer.insertBefore(mobileMenuToggle, navLinks);
            
            const mobileStyles = document.createElement('style');
            mobileStyles.textContent = `
                .mobile-menu-toggle {
                    display: none;
                    flex-direction: column;
                    cursor: pointer;
                    background: none;
                    border: none;
                    padding: 5px;
                }
                
                .mobile-menu-toggle span {
                    width: 25px;
                    height: 3px;
                    background: var(--light-color);
                    margin: 3px 0;
                    transition: 0.3s;
                    border-radius: 2px;
                }
                
                .mobile-menu-toggle.active span:nth-child(1) {
                    transform: rotate(-45deg) translate(-5px, 6px);
                }
                
                .mobile-menu-toggle.active span:nth-child(2) {
                    opacity: 0;
                }
                
                .mobile-menu-toggle.active span:nth-child(3) {
                    transform: rotate(45deg) translate(-5px, -6px);
                }
                
                .nav-links.active {
                    color: var(--light-color);
                }
                
                .scroll-to-top {
                    position: fixed;
                    bottom: 30px;
                    right: 30px;
                    width: 60px;
                    height: 60px;
                    background: var(--gradient-primary);
                    border: none;
                    border-radius: 50%;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 1.5rem;
                    color: white;
                    opacity: 0;
                    transform: translateY(100px);
                    transition: all 0.3s ease;
                    z-index: 999;
                    box-shadow: 0 5px 15px rgba(255, 71, 87, 0.4);
                }
                
                .scroll-to-top.show {
                    opacity: 1;
                    transform: translateY(0);
                }
                
                .scroll-to-top:hover {
                    transform: translateY(-5px) scale(1.1);
                    box-shadow: var(--shadow-glow);
                }
                
                @media (max-width: 768px) {
                    .mobile-menu-toggle {
                        display: flex;
                    }
                    
                    .nav-links {
                        position: fixed;
                        top: 80px;
                        right: -100%;
                        width: 300px;
                        height: calc(100vh - 80px);
                        background: rgba(28, 28, 46, 0.98);
                        flex-direction: column;
                        justify-content: flex-start;
                        align-items: center;
                        gap: 2rem;
                        padding: 3rem 0;
                        transition: right 0.3s ease;
                    }
                    
                    .nav-links.active {
                        right: 0;
                    }
                    
                    .nav-links a {
                        padding: 15px 30px;
                        font-size: 1.2rem;
                        width: 80%;
                        text-align: center;
                    }
                }
                
                .section-animate {
                    opacity: 0;
                    transform: translateY(50px);
                    transition: all 0.8s ease;
                }
                
                .section-animate.animate {
                    opacity: 1;
                    transform: translateY(0);
                }
                
                .grid-item-animate {
                    opacity: 0;
                    transform: translateY(30px);
                    transition: all 0.6s ease;
                }
                
                .grid-item-animate.animate {
                    opacity: 1;
                    transform: translateY(0);
                }
                
                .nav-links a.active {
                    background: var(--gradient-primary);
                    color: var(--light-color);
                    transform: translateY(-3px);
                    box-shadow: var(--shadow-glow);
                }
                
                .nav-links a.active::before {
                    left: 0;
                }
                
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
                
                @keyframes trailFade {
                    0% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
                    100% { opacity: 0; transform: translate(-50%, -50%) scale(0.3); }
                }
            `;
            document.head.appendChild(mobileStyles);
            
            mobileMenuToggle.addEventListener('click', function() {
                this.classList.toggle('active');
                navLinks.classList.toggle('active');
            });

            const navLinkItems = document.querySelectorAll('.nav-links a');
            navLinkItems.forEach(link => {
                link.addEventListener('click', function() {
                    mobileMenuToggle.classList.remove('active');
                    navLinks.classList.remove('active');
                });
            });

            const scrollToTopBtn = document.createElement('button');
            scrollToTopBtn.className = 'scroll-to-top';
            scrollToTopBtn.innerHTML = '↑';
            scrollToTopBtn.id = 'scrollToTop';
            document.body.appendChild(scrollToTopBtn);

            navLinkItems.forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    const targetId = this.getAttribute('href');
                    const targetSection = document.querySelector(targetId);
                    
                    if (targetSection) {
                        const offsetTop = targetSection.offsetTop - 80;
                        window.scrollTo({
                            top: offsetTop,
                            behavior: 'smooth'
                        });
                    }
                });
            });

            scrollToTopBtn.addEventListener('click', function() {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });

            window.addEventListener('scroll', function() {
                const scrollY = window.scrollY;
                
                if (scrollY > 300) {
                    scrollToTopBtn.classList.add('show');
                } else {
                    scrollToTopBtn.classList.remove('show');
                }

                updateActiveNavLink();
            });

            function updateActiveNavLink() {
                const sections = document.querySelectorAll('section[id]');
                const scrollY = window.scrollY + 100;

                navLinkItems.forEach(link => link.classList.remove('active'));

                sections.forEach(section => {
                    const sectionHeight = section.offsetHeight;
                    const sectionTop = section.offsetTop;
                    const sectionId = section.getAttribute('id');

                    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                        const correspondingNavLink = document.querySelector(`a[href="#${sectionId}"]`);
                        if (correspondingNavLink) {
                            correspondingNavLink.classList.add('active');
                        }
                    }
                });
            }

            const sectionTitles = document.querySelectorAll('.section-title');
            const aboutContent = document.querySelector('.about-content');
            const missionContent = document.querySelector('.mission-content');
            const gridContents = document.querySelectorAll('.grid-content');
            const gridItems = document.querySelectorAll('.grid-item');

            sectionTitles.forEach(title => title.classList.add('section-animate'));
            if (aboutContent) aboutContent.classList.add('section-animate');
            if (missionContent) missionContent.classList.add('section-animate');
            gridContents.forEach(grid => grid.classList.add('section-animate'));
            gridItems.forEach(item => item.classList.add('grid-item-animate'));

            const observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            };

            const observer = new IntersectionObserver(function(entries) {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate');
                        
                        if (entry.target.classList.contains('grid-content')) {
                            const items = entry.target.querySelectorAll('.grid-item-animate');
                            items.forEach((item, index) => {
                                setTimeout(() => {
                                    item.classList.add('animate');
                                }, index * 200);
                            });
                        }
                    }
                });
            }, observerOptions);

            const animateElements = document.querySelectorAll('.section-animate');
            animateElements.forEach(el => observer.observe(el));

            window.addEventListener('scroll', function() {
                const scrolled = window.scrollY;
                const hero = document.querySelector('.hero');
                const heroContent = document.querySelector('.hero-content');
            });
        });
    </script>*/
    