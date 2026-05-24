document.addEventListener("DOMContentLoaded", () => {

    /* =========================================
       1. Custom Liquid Cursor (Desktop Only)
       ========================================= */
    if (window.innerWidth > 768) {
        const cursorDot = document.createElement("div");
        cursorDot.classList.add("cursor-dot");
        const cursorRing = document.createElement("div");
        cursorRing.classList.add("cursor-ring");
        document.body.appendChild(cursorDot);
        document.body.appendChild(cursorRing);

        let mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2;
        let ringX = mouseX, ringY = mouseY;

        window.addEventListener("mousemove", (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
        });

        const renderCursor = () => {
            // Smooth following logic for the outer ring
            ringX += (mouseX - ringX) * 0.15;
            ringY += (mouseY - ringY) * 0.15;
            cursorRing.style.transform = `translate(${ringX}px, ${ringY}px)`;
            requestAnimationFrame(renderCursor);
        };
        requestAnimationFrame(renderCursor);

        // Hover Effect on Links & Buttons
        const interactables = document.querySelectorAll("a, button, .portfolio-item, .glass-card, .btn");
        interactables.forEach(el => {
            el.addEventListener("mouseenter", () => cursorRing.classList.add("hovered"));
            el.addEventListener("mouseleave", () => cursorRing.classList.remove("hovered"));
        });
    }

    /* =========================================
       2. Magnetic Buttons Effect
       ========================================= */
    const magnetButtons = document.querySelectorAll('.btn');
    magnetButtons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = `translate(0px, 0px)`;
        });
    });

    /* =========================================
       3. 3D Glass Card Tilt Effect
       ========================================= */
    const tiltCards = document.querySelectorAll('.glass-card, .service-item, .pricing-card, .team-card, .review-card, .addon-item');
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            // Calculate tilt angles (max 10 degrees)
            const rotateX = ((y - centerY) / centerY) * -10;
            const rotateY = ((x - centerX) / centerX) * 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)`;
        });
    });

    /* =========================================
       4. Dark / Light Mode Toggle
       ========================================= */
    const themeToggle = document.getElementById("theme-toggle");
    const body = document.body;
    const savedTheme = localStorage.getItem("world_theme");

    if (savedTheme === "light") {
        body.classList.add("light-mode");
        if (themeToggle) themeToggle.classList.replace("fa-sun", "fa-moon");
    }

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            body.classList.toggle("light-mode");
            if (body.classList.contains("light-mode")) {
                localStorage.setItem("world_theme", "light");
                themeToggle.classList.replace("fa-sun", "fa-moon");
            } else {
                localStorage.setItem("world_theme", "dark");
                themeToggle.classList.replace("fa-moon", "fa-sun");
            }
        });
    }

    /* =========================================
       5. Safe Loader
       ========================================= */
    const loader = document.getElementById("loader");
    if (loader) {
        let loaderHidden = false;
        const hideLoader = () => {
            if (loaderHidden) return;
            loaderHidden = true;
            loader.style.opacity = "0";
            setTimeout(() => { loader.style.display = "none"; }, 800);
        };
        window.addEventListener("load", hideLoader);
        setTimeout(hideLoader, 1500); // Failsafe
    }

    /* =========================================
       6. Header, Mobile Menu & Parallax
       ========================================= */
    const header = document.getElementById("header");
    const hamburger = document.querySelector(".hamburger");
    const navLinks = document.querySelector(".nav-links");
    const heroBg = document.querySelector(".hero");
    const pageHeroBg = document.querySelector(".page-hero");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) header.classList.add("scrolled");
        else header.classList.remove("scrolled");

        // Subtle Parallax
        if (heroBg) heroBg.style.backgroundPositionY = (window.scrollY * 0.4) + "px";
        if (pageHeroBg) pageHeroBg.style.backgroundPositionY = (window.scrollY * 0.4) + "px";
    });

    if (hamburger) {
        hamburger.addEventListener("click", () => {
            navLinks.classList.toggle("active");
            const icon = hamburger.querySelector("i");
            icon.classList.toggle("fa-bars");
            icon.classList.toggle("fa-times");
        });
    }

    // Active Navigation
    const currentPath = window.location.pathname.split('/').pop();
    document.querySelectorAll('.nav-links a').forEach(link => {
        const linkPath = link.getAttribute('href');
        if (linkPath === currentPath || (currentPath === '' && linkPath === 'index.html')) {
            link.classList.add('active');
        }
    });

    /* =========================================
       7. Scroll Reveal Animations
       ========================================= */
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: "0px 0px -50px 0px" });

    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => revealObserver.observe(el));

    /* =========================================
       8. Smooth Number Counters
       ========================================= */
    let counted = false;
    const counters = document.querySelectorAll('.counter');
    const counterObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !counted) {
            counted = true;
            counters.forEach(counter => {
                const target = +counter.getAttribute('data-target');
                const increment = target / 100;
                let current = 0;
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        counter.innerText = Math.ceil(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.innerText = target + (target >= 500 ? '+' : '');
                    }
                };
                updateCounter();
            });
        }
    }, { threshold: 0.5 });
    if (counters.length > 0) counterObserver.observe(counters[0]);

    /* =========================================
       9. Contact Form (WhatsApp Integration)
       ========================================= */
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            try {
                const name = document.getElementById("name") ? document.getElementById("name").value : "N/A";
                const email = document.getElementById("email") ? document.getElementById("email").value : "N/A";
                const phone = document.getElementById("phone") ? document.getElementById("phone").value : "N/A";
                const service = document.getElementById("service") ? document.getElementById("service").value : "N/A";
                const subject = document.getElementById("subject") ? document.getElementById("subject").value : "N/A";
                const message = document.getElementById("message") ? document.getElementById("message").value : "N/A";

                const waText = `*New Website Inquiry!* 🚀%0A%0A*Name:* ${name}%0A*Email:* ${email}%0A*Phone:* ${phone}%0A*Service:* ${service}%0A*Subject:* ${subject}%0A*Message:* ${message}`;
                const waNumber = "919170055886";

                window.open(`https://wa.me/${waNumber}?text=${waText}`, '_blank');
                contactForm.reset();
            } catch (error) {
                alert("Please fill all required fields correctly.");
            }
        });
    }

    /* =========================================
       10. Portfolio Filtering & Lightbox
       ========================================= */
    const portfolioGallery = document.getElementById("portfolio-gallery");
    const portfolioData = [
        { cat: "wedding", title: "Royal Palace Wedding", img: "https://picsum.photos/600/800?random=101" },
        { cat: "events", title: "Tech Summit 2025", img: "https://picsum.photos/600/500?random=102" },
        { cat: "videos", title: "Brand Anthem", img: "https://picsum.photos/600/700?random=103" },
        { cat: "wedding", title: "Destination Beach Vows", img: "https://picsum.photos/600/600?random=104" },
        { cat: "events", title: "Corporate Gala", img: "https://picsum.photos/600/900?random=105" },
        { cat: "videos", title: "Fashion Week Reel", img: "https://picsum.photos/600/400?random=106" },
        { cat: "wedding", title: "Intimate Elopement", img: "https://picsum.photos/600/750?random=107" },
        { cat: "events", title: "Music Festival", img: "https://picsum.photos/600/550?random=108" },
        { cat: "videos", title: "Product Launch", img: "https://picsum.photos/600/650?random=109" }
    ];

    if (portfolioGallery) {
        const renderPortfolio = (filter = "all") => {
            portfolioGallery.innerHTML = "";
            portfolioData.forEach(item => {
                if (filter === "all" || item.cat === filter) {
                    portfolioGallery.insertAdjacentHTML("beforeend", `
                        <div class="portfolio-item reveal active">
                            <img src="${item.img}" alt="${item.title}">
                            <div class="portfolio-overlay">
                                <span class="po-cat">${item.cat}</span>
                                <h3>${item.title}</h3>
                            </div>
                        </div>
                    `);
                }
            });
            bindLightbox();
        };

        renderPortfolio();
        document.querySelectorAll(".filter-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                renderPortfolio(btn.getAttribute("data-filter"));
            });
        });
    }

    function bindLightbox() {
        const lightbox = document.getElementById("lightbox");
        const lightboxImg = document.getElementById("lightbox-img");
        if (!lightbox) return;

        document.querySelectorAll(".portfolio-item img").forEach(img => {
            img.parentElement.addEventListener("click", () => {
                lightboxImg.src = img.src;
                lightbox.classList.add("active");
            });
        });

        document.querySelector(".close-lightbox")?.addEventListener("click", () => lightbox.classList.remove("active"));
        lightbox.addEventListener("click", (e) => { if (e.target === lightbox) lightbox.classList.remove("active"); });
    }
    bindLightbox();
});