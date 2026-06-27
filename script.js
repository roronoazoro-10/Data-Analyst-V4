window.addEventListener('load', () => {
    // Register GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // 1. Vertical Snap Animations
    gsap.utils.toArray('.snap-element').forEach(el => {
        gsap.fromTo(el, 
            { 
                y: 80, 
                rotateX: -12, 
                rotateZ: -1,  
                scale: 0.94, 
                opacity: 0,
                transformPerspective: 1000 
            },
            {
                y: 0, 
                rotateX: 0, 
                rotateZ: 0,
                scale: 1, 
                opacity: 1, 
                duration: 1.1, 
                ease: "back.out(1.5)", 
                scrollTrigger: {
                    trigger: el,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    });

    // 2. Horizontal Scroll Matrix (For Projects)
    const horizontalScroll = gsap.to(".horizontal-track", {
        xPercent: -75, 
        ease: "none",
        scrollTrigger: {
            trigger: "#portfolio-pin", 
            pin: true, 
            scrub: 0.5, 
            start: "top top", 
            end: "+=2000",
            invalidateOnRefresh: true
        }
    });

    // Horizontal Card Entry Reveal
    gsap.utils.toArray('.horiz-anim-card').forEach(card => {
        gsap.fromTo(card,
            { 
                opacity: 0, x: 80, rotateY: 12, scale: 0.94, transformPerspective: 1000
            },
            {
                opacity: 1, x: 0, rotateY: 0, scale: 1, duration: 1.1, ease: "back.out(1.5)",
                scrollTrigger: {
                    trigger: card,
                    containerAnimation: horizontalScroll,
                    start: "left 85%",
                    end: "right 15%",
                    toggleActions: "play reverse play reverse"
                }
            }
        );
    });

    ScrollTrigger.refresh();

    // 3. Dynamic 3D Mouse Tilt Effect (Restricted to Desktop/Fine Pointers only)
    if (window.matchMedia("(pointer: fine)").matches) {
        // Updated to apply 3D effect to '.social-card' instead of old '.contact-box'
        const tiltCards = document.querySelectorAll('.hero-card, .project-card, .profile-card, .social-card');
        
        tiltCards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left; 
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const tiltStrength = 8; 
                const rotateX = ((y - centerY) / centerY) * -tiltStrength;
                const rotateY = ((x - centerX) / centerX) * tiltStrength;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.02)`;
                card.style.transition = 'transform 0.1s ease-out, box-shadow 0.1s ease-out';
                card.style.zIndex = '10';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0) scale(1)`;
                card.style.transition = 'transform 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                card.style.zIndex = '1';
                
                setTimeout(() => {
                    card.style.transform = '';
                    card.style.transition = '';
                }, 600);
            });
        });
    }

    // 4. Toggle Switch Logic
    const btnProjects = document.getElementById('btn-projects');
    const btnCerts = document.getElementById('btn-certs');
    const toggleSlider = document.getElementById('toggle-slider');
    const viewProjects = document.getElementById('view-projects');
    const viewCerts = document.getElementById('view-certs');

    if (btnProjects && btnCerts) {
        btnProjects.addEventListener('click', () => {
            // Update Toggle Button UI
            btnCerts.classList.remove('active');
            btnProjects.classList.add('active');
            toggleSlider.style.transform = 'translateX(0)';
            
            // Switch Views
            viewCerts.style.display = 'none';
            viewProjects.style.display = 'block';
            
            // Crucial: Recalculate ScrollTrigger so horizontal scrolling doesn't break
            ScrollTrigger.refresh();
        });

        btnCerts.addEventListener('click', () => {
            // Update Toggle Button UI
            btnProjects.classList.remove('active');
            btnCerts.classList.add('active');
            toggleSlider.style.transform = 'translateX(100%)';
            
            // Switch Views
            viewProjects.style.display = 'none';
            viewCerts.style.display = 'block';
            
            // Crucial: Recalculate ScrollTrigger so page layout corrects itself
            ScrollTrigger.refresh();
        });
    }
});