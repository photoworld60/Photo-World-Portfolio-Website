document.addEventListener("DOMContentLoaded", () => {

    /* =========================================
       1. Loader (Fixed with Safety Fallback)
       ========================================= */
    const loader = document.getElementById("loader");
    if (loader) {
        let loaderHidden = false;

        const hideLoader = () => {
            if (loaderHidden) return; // Prevent running twice
            loaderHidden = true;

            loader.style.opacity = "0";
            setTimeout(() => {
                loader.style.display = "none";
            }, 600);
        };

        // Try to hide when everything (including images) loads
        window.addEventListener("load", hideLoader);

        // SAFETY FALLBACK: If images are taking too long (e.g., picsum.photos is slow),
        // force the loader to hide after 1.5 seconds anyway.
        setTimeout(hideLoader, 1500);
    }

    /* =========================================
       2. Header & Mobile Menu & Scroll Top
       ========================================= */
    const header = document.getElementById("header");
    const hamburger = document.querySelector(".hamburger");
    const navLinks = document.querySelector(".nav-links");
    const scrollTopBtn = document.querySelector(".scroll-top");

    // Scroll Effects
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

        if (window.scrollY > 500) {
            scrollTopBtn.classList.add("visible");
        } else {
            scrollTopBtn.classList.remove("visible");
        }
    });

    // Mobile Menu Toggle
    if (hamburger) {
        hamburger.addEventListener("click", () => {
            navLinks.classList.toggle("active");
            const icon = hamburger.querySelector("i");
            if (navLinks.classList.contains("active")) {
                icon.classList.remove("fa-bars");
                icon.classList.add("fa-times");
            } else {
                icon.classList.remove("fa-times");
                icon.classList.add("fa-bars");
            }
        });
    }

    // Active Navigation Link
    const currentPath = window.location.pathname.split('/').pop();
    const navItems = document.querySelectorAll('.nav-links a');
    navItems.forEach(link => {
        const linkPath = link.getAttribute('href');
        if (linkPath === currentPath || (currentPath === '' && linkPath === 'index.html')) {
            link.classList.add('active');
        }
    });

    /* =========================================
       3. Scroll Reveal Animations
       ========================================= */
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Run once
            }
        });
    }, revealOptions);

    revealElements.forEach(el => revealObserver.observe(el));

    /* =========================================
       4. Number Counters
       ========================================= */
    const counters = document.querySelectorAll('.counter');
    let counted = false;

    const counterObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !counted) {
            counted = true;
            counters.forEach(counter => {
                const target = +counter.getAttribute('data-target');
                const duration = 2000; // 2 seconds
                const increment = target / (duration / 16); // 60fps

                let current = 0;
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        counter.innerText = Math.ceil(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.innerText = target + (target >= 500 ? '+' : ''); // Add + for big numbers
                    }
                };
                updateCounter();
            });
        }
    }, { threshold: 0.5 });

    if (counters.length > 0) {
        counterObserver.observe(counters[0]);
    }

    /* =========================================
       5. Portfolio Generator & Filter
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
                    const html = `
                        <div class="portfolio-item">
                            <img src="${item.img}" alt="${item.title}">
                            <div class="portfolio-overlay">
                                <span class="po-cat">${item.cat}</span>
                                <h3>${item.title}</h3>
                            </div>
                        </div>
                    `;
                    portfolioGallery.insertAdjacentHTML("beforeend", html);
                }
            });
            bindLightbox();
        };

        renderPortfolio();

        const filterBtns = document.querySelectorAll(".filter-btn");
        filterBtns.forEach(btn => {
            btn.addEventListener("click", () => {
                filterBtns.forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
                renderPortfolio(btn.getAttribute("data-filter"));
            });
        });
    }

    /* =========================================
       6. Lightbox
       ========================================= */
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const closeBtn = document.querySelector(".close-lightbox");

    function bindLightbox() {
        if (!lightbox) return;
        const items = document.querySelectorAll(".portfolio-item img");

        items.forEach(img => {
            img.parentElement.addEventListener("click", () => {
                lightboxImg.src = img.src;
                lightbox.classList.add("active");
            });
        });

        if (closeBtn) {
            closeBtn.addEventListener("click", () => {
                lightbox.classList.remove("active");
            });
        }

        lightbox.addEventListener("click", (e) => {
            if (e.target === lightbox) {
                lightbox.classList.remove("active");
            }
        });
    }

    bindLightbox();

    /* =========================================
       7. Contact Form Handling (WhatsApp)
       ========================================= */
    const contactForm = document.getElementById("contactForm");
    const popupMsg = document.getElementById("popup-msg");

    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();

            try {
                const name = document.getElementById("name") ? document.getElementById("name").value : "Not Provided";
                const email = document.getElementById("email") ? document.getElementById("email").value : "Not Provided";
                const phone = document.getElementById("phone") ? document.getElementById("phone").value : "Not Provided";
                const service = document.getElementById("service") ? document.getElementById("service").value : "Not Provided";
                const subject = document.getElementById("subject") ? document.getElementById("subject").value : "Not Provided";
                const message = document.getElementById("message") ? document.getElementById("message").value : "Not Provided";

                const waText = `*New Website Inquiry!* 🚀%0A%0A*Name:* ${name}%0A*Email:* ${email}%0A*Phone:* ${phone}%0A*Service:* ${service}%0A*Subject:* ${subject}%0A*Message:* ${message}`;

                const waNumber = "919170055886";

                window.open(`https://wa.me/${waNumber}?text=${waText}`, '_blank');

                if (popupMsg) {
                    popupMsg.classList.add("show");
                    setTimeout(() => {
                        popupMsg.classList.remove("show");
                    }, 3500);
                }

                contactForm.reset();

            } catch (error) {
                console.error("Error submitting form:", error);
                alert("Something went wrong. Please make sure all required fields are filled.");
            }
        });
    }

    /* =========================================
       9. Dark / Light Mode Toggle
       ========================================= */
    const themeToggle = document.getElementById("theme-toggle");
    const body = document.body;

    // Check if the user previously saved a theme preference
    const savedTheme = localStorage.getItem("world_theme");

    // If they chose light mode previously, apply it instantly
    if (savedTheme === "light") {
        body.classList.add("light-mode");
        if (themeToggle) {
            themeToggle.classList.replace("fa-sun", "fa-moon");
        }
    }

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            // Toggle the light-mode class
            body.classList.toggle("light-mode");

            // Check which mode is currently active and save it
            if (body.classList.contains("light-mode")) {
                localStorage.setItem("world_theme", "light");
                themeToggle.classList.replace("fa-sun", "fa-moon");
            } else {
                localStorage.setItem("world_theme", "dark");
                themeToggle.classList.replace("fa-moon", "fa-sun");
            }
        });
    }
});