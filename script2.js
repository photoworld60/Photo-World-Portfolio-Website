document.addEventListener("DOMContentLoaded", () => {

    /* =========================================
       1. Loader
       ========================================= */
    const loader = document.getElementById("loader");
    if (loader) {
        window.addEventListener("load", () => {
            setTimeout(() => {
                loader.style.opacity = "0";
                setTimeout(() => {
                    loader.style.display = "none";
                }, 600);
            }, 500); // Small delay to let animations sync
        });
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

    // Sample Data to inject into the empty masonry grid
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
        // Render Function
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
            // Re-bind Lightbox events to new elements
            bindLightbox();
        };

        // Initial Render
        renderPortfolio();

        // Filter Logic
        const filterBtns = document.querySelectorAll(".filter-btn");
        filterBtns.forEach(btn => {
            btn.addEventListener("click", () => {
                // Remove active class from all
                filterBtns.forEach(b => b.classList.remove("active"));
                // Add active to clicked
                btn.classList.add("active");
                // Render based on data-filter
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

        // Close on X click
        closeBtn.addEventListener("click", () => {
            lightbox.classList.remove("active");
        });

        // Close on background click
        lightbox.addEventListener("click", (e) => {
            if (e.target === lightbox) {
                lightbox.classList.remove("active");
            }
        });
    }

    // Call once in case portfolio items exist statically in HTML
    bindLightbox();


    /* =========================================
       7. Contact Form Handling
       ========================================= */
    const contactForm = document.getElementById("contactForm");
    const popupMsg = document.getElementById("popup-msg");

    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();

            // Show Success Message
            popupMsg.classList.add("show");

            // Reset Form
            contactForm.reset();

            // Hide Message after 3.5s
            setTimeout(() => {
                popupMsg.classList.remove("show");
            }, 3500);
        });
    }

    /* =========================================
       8. Contact Form Handling (WhatsApp Integration)
       ========================================= */
    const contactForm = document.getElementById("contactForm");
    const popupMsg = document.getElementById("popup-msg");

    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            // 1. Instantly stop the page from reloading
            e.preventDefault();

            try {
                // 2. Safely grab values (uses empty string if a field is somehow missing)
                const name = document.getElementById("name") ? document.getElementById("name").value : "Not Provided";
                const email = document.getElementById("email") ? document.getElementById("email").value : "Not Provided";
                const phone = document.getElementById("phone") ? document.getElementById("phone").value : "Not Provided";
                const service = document.getElementById("service") ? document.getElementById("service").value : "Not Provided";
                const subject = document.getElementById("subject") ? document.getElementById("subject").value : "Not Provided";
                const message = document.getElementById("message") ? document.getElementById("message").value : "Not Provided";

                // 3. Format the message for WhatsApp (%0A creates a line break)
                const waText = `*New Website Inquiry!* 🚀%0A%0A*Name:* ${name}%0A*Email:* ${email}%0A*Phone:* ${phone}%0A*Service:* ${service}%0A*Subject:* ${subject}%0A*Message:* ${message}`;

                // 4. Your WhatsApp Number
                const waNumber = "919170055886";

                // 5. Open WhatsApp in a new tab
                window.open(`https://wa.me/${waNumber}?text=${waText}`, '_blank');

                // 6. Show Success Popup if it exists
                if (popupMsg) {
                    popupMsg.classList.add("show");
                    setTimeout(() => {
                        popupMsg.classList.remove("show");
                    }, 3500);
                }

                // 7. Clear the form fields
                contactForm.reset();

            } catch (error) {
                console.error("Error submitting form:", error);
                alert("Something went wrong. Please make sure all required fields are filled.");
            }
        });
    }
});