document.addEventListener('DOMContentLoaded', function () {
    // GSAP Plugins
    gsap.registerPlugin(ScrollTrigger);

    // Initial Hero Animations
    const tl = gsap.timeline();

    tl.from('.hero-badge', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
    })
        .from('.hero-title', {
            y: 30,
            opacity: 0,
            duration: 1,
            ease: 'power4.out'
        }, '-=0.5')
        .from('.hero-description', {
            y: 20,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out'
        }, '-=0.6')
        .from('.hero-btns', {
            y: 20,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out'
        }, '-=0.6')
        .from('.hero-image-container', {
            scale: 0.8,
            opacity: 0,
            duration: 1.2,
            ease: 'elastic.out(1, 0.5)'
        }, '-=1');

    // Section entry animations
    gsap.utils.toArray('section').forEach(section => {
        gsap.from(section.querySelectorAll('.section-tag, .section-title, .about-grid, .skills-grid, .projects-grid, .contact-grid'), {
            scrollTrigger: {
                trigger: section,
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            y: 50,
            opacity: 0,
            duration: 1,
            stagger: 0.2,
            ease: 'power3.out'
        });
    });

    // Project card hover animations (using CSS mostly, but adding a subtle GSAP touch)
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            gsap.to(card.querySelector('img'), { scale: 1.1, duration: 0.6 });
        });
        card.addEventListener('mouseleave', () => {
            gsap.to(card.querySelector('img'), { scale: 1, duration: 0.6 });
        });
    });

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Hamburger Menu Logic
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link, .btn-nav');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');

            if (navMenu.classList.contains('active')) {
                gsap.from('.nav-menu li', {
                    x: 50,
                    opacity: 0,
                    stagger: 0.1,
                    duration: 0.5,
                    ease: 'power2.out'
                });
            }
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Smooth Scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Background Glow Mouse Follow
    document.addEventListener('mousemove', (e) => {
        const { clientX, clientY } = e;
        const xPos = (clientX / window.innerWidth - 0.5) * 40;
        const yPos = (clientY / window.innerHeight - 0.5) * 40;

        gsap.to('.bg-glow-1', {
            x: xPos,
            y: yPos,
            duration: 2,
            ease: 'power2.out'
        });

        gsap.to('.bg-glow-2', {
            x: -xPos,
            y: -yPos,
            duration: 2,
            ease: 'power2.out'
        });

        // Avatar parallax
        gsap.to('.hero-avatar', {
            x: xPos * 0.5,
            y: yPos * 0.5,
            duration: 1.5,
            ease: 'power3.out'
        });
    });

    // Contact Form Handling
    // --- EmailJS Initialization ---
    // User needs to get this from: https://dashboard.emailjs.com/admin/account
    (function () {
        emailjs.init("sz1a3Sd4LnQaK8jEK"); // Placeholder: Replace with your Public Key
    })();

    // --- Contact Form Handling (Secure & Robust) ---
    const contactForm = document.getElementById('contact-form');
    let lastSubmitTime = 0;

    if (contactForm) {
        contactForm.addEventListener('submit', async function (e) {
            e.preventDefault();

            const btn = this.querySelector('.btn-submit');
            const originalText = btn.textContent;
            const now = Date.now();

            // 1. Bot Protection: Honeypot Check
            const hpField = this.querySelector('input[name="b_phone"]').value;
            if (hpField) {
                console.warn("Bot detected via Honeypot.");
                return; // Silent fail for bots
            }

            // 2. Security: Client-side Rate Limiting (60 seconds)
            if (now - lastSubmitTime < 60000) {
                const timeLeft = Math.ceil((60000 - (now - lastSubmitTime)) / 1000);
                btn.textContent = `Wait ${timeLeft}s ⏳`;
                btn.style.background = '#f59e0b';
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.style.background = '';
                }, 2000);
                return;
            }

            // 3. UI Feedback
            btn.textContent = 'Sending...';
            btn.disabled = true;

            try {
                // 4. Send Email via EmailJS
                // Parameters: Service_ID, Template_ID, Form_Element
                // Template should use: {{user_name}}, {{user_email}}, {{message}}
                const result = await emailjs.sendForm(
                    'service_33dl1l7', // Replace with your Service ID
                    'template_tw5uctg', // Replace with your Template ID
                    this
                );

                if (result.status === 200) {
                    lastSubmitTime = Date.now();
                    btn.textContent = 'Message Sent! ✨';
                    btn.style.background = '#10b981';
                    contactForm.reset();
                } else {
                    throw new Error('EmailJS Error');
                }
            } catch (error) {
                console.error("Submission failed:", error);
                btn.textContent = 'Retry Later ❌';
                btn.style.background = '#ef4444';
            }

            // Reset button after 3 seconds
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = '';
                btn.disabled = false;
            }, 3000);
        });
    }
});