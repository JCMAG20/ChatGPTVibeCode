/* =========================================================
   JUCEL MAGA - VA PORTFOLIO
   MAIN JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       ELEMENTS
    ===================================================== */

    const header = document.querySelector(".header");
    const menuToggle = document.querySelector("#menu-toggle");
    const navMenu = document.querySelector("#nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("main section[id]");
    const contactForm = document.querySelector("#contact-form");
    const formMessage = document.querySelector("#form-message");
    const yearElement = document.querySelector("#year");


    /* =====================================================
       MOBILE NAVIGATION
    ===================================================== */

    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", () => {

            navMenu.classList.toggle("active");

            const isOpen = navMenu.classList.contains("active");

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );

            const icon = menuToggle.querySelector("i");

            if (icon) {
                icon.classList.toggle("fa-bars", !isOpen);
                icon.classList.toggle("fa-xmark", isOpen);
            }

        });


        /* Close menu when clicking a navigation link */

        navLinks.forEach(link => {

            link.addEventListener("click", () => {

                navMenu.classList.remove("active");

                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation"
                );

                const icon = menuToggle.querySelector("i");

                if (icon) {
                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");
                }

            });

        });

    }


    /* =====================================================
       HEADER SCROLL EFFECT
    ===================================================== */

    const handleHeaderScroll = () => {

        if (!header) return;

        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

    };

    handleHeaderScroll();

    window.addEventListener("scroll", handleHeaderScroll);


    /* =====================================================
       ACTIVE NAVIGATION LINK
    ===================================================== */

    const updateActiveNav = () => {

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (
                window.scrollY >= sectionTop - 150 &&
                window.scrollY < sectionTop + sectionHeight - 150
            ) {
                currentSection = section.getAttribute("id");
            }

        });


        navLinks.forEach(link => {

            link.classList.remove("active");

            const href = link.getAttribute("href");

            if (href === `#${currentSection}`) {
                link.classList.add("active");
            }

        });

    };

    updateActiveNav();

    window.addEventListener("scroll", updateActiveNav);


    /* =====================================================
       SMOOTH SCROLL
    ===================================================== */

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const target = document.querySelector(targetId);

            if (!target) {
                return;
            }

            event.preventDefault();

            const headerHeight = header
                ? header.offsetHeight
                : 0;

            const targetPosition =
                target.getBoundingClientRect().top +
                window.pageYOffset -
                headerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: "smooth"
            });

        });

    });


    /* =====================================================
       SCROLL REVEAL ANIMATION
    ===================================================== */

    const revealElements = document.querySelectorAll(
        ".section-heading, " +
        ".about-text, " +
        ".stat, " +
        ".service-card, " +
        ".timeline-item, " +
        ".skills-column, " +
        ".portfolio-card, " +
        ".education-card, " +
        ".contact-info, " +
        ".contact-form"
    );


    revealElements.forEach(element => {

        element.classList.add("reveal");

    });


    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );


        revealElements.forEach(element => {

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach(element => {

            element.classList.add("visible");

        });

    }


    /* =====================================================
       STAGGER PORTFOLIO / SERVICE ANIMATIONS
    ===================================================== */

    const animatedGroups = [
        ".service-card",
        ".portfolio-card",
        ".education-card",
        ".stat"
    ];


    animatedGroups.forEach(selector => {

        const elements = document.querySelectorAll(selector);

        elements.forEach((element, index) => {

            element.style.transitionDelay =
                `${index * 0.08}s`;

        });

    });


    /* =====================================================
       CONTACT FORM
    ===================================================== */

    if (contactForm) {

        contactForm.addEventListener("submit", (event) => {

            event.preventDefault();


            const nameInput =
                contactForm.querySelector("#name");

            const emailInput =
                contactForm.querySelector("#email");

            const subjectInput =
                contactForm.querySelector("#subject");

            const messageInput =
                contactForm.querySelector("#message");


            const name =
                nameInput ? nameInput.value.trim() : "";

            const email =
                emailInput ? emailInput.value.trim() : "";

            const subject =
                subjectInput ? subjectInput.value.trim() : "";

            const message =
                messageInput ? messageInput.value.trim() : "";


            /* Basic validation */

            if (!name || !email || !subject || !message) {

                showFormMessage(
                    "Please complete all fields.",
                    "error"
                );

                return;

            }


            /* Email validation */

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {

                showFormMessage(
                    "Please enter a valid email address.",
                    "error"
                );

                return;

            }


            /*
             * IMPORTANT:
             *
             * This does not send the form to a server.
             *
             * It opens the visitor's default email application
             * using mailto.
             *
             * Replace YOUR_EMAIL@gmail.com with your real email.
             */

            const recipient =
                "maga.jucel20@gmail.com";


            const mailSubject =
                encodeURIComponent(subject);

            const mailBody =
                encodeURIComponent(
                    `Hello Jucel,\n\n` +
                    `Name: ${name}\n` +
                    `Email: ${email}\n\n` +
                    `Message:\n${message}`
                );


            const mailtoLink =
                `mailto:${recipient}` +
                `?subject=${mailSubject}` +
                `&body=${mailBody}`;


            showFormMessage(
                "Opening your email application...",
                "success"
            );


            window.location.href = mailtoLink;

        });

    }


    /* =====================================================
       FORM MESSAGE
    ===================================================== */

    function showFormMessage(message, type) {

        if (!formMessage) return;

        formMessage.textContent = message;

        formMessage.classList.remove(
            "success",
            "error"
        );

        formMessage.classList.add(type);

    }


    /* =====================================================
       CURRENT YEAR
    ===================================================== */

    if (yearElement) {

        yearElement.textContent =
            new Date().getFullYear();

    }


    /* =====================================================
       PORTFOLIO IMAGE FALLBACK
    ===================================================== */

    const portfolioImages =
        document.querySelectorAll(".portfolio-image img");


    portfolioImages.forEach(image => {

        image.addEventListener("error", () => {

            image.style.display = "none";

        });

    });


    /* =====================================================
       PROFILE IMAGE FALLBACK
    ===================================================== */

    const profileImage =
        document.querySelector(".profile-image");


    if (profileImage) {

        profileImage.addEventListener("error", () => {

            profileImage.style.display = "none";

        });

    }


    /* =====================================================
       ESC KEY
       Close mobile menu
    ===================================================== */

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {

            if (navMenu) {
                navMenu.classList.remove("active");
            }

            if (menuToggle) {

                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation"
                );

                const icon =
                    menuToggle.querySelector("i");

                if (icon) {

                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");

                }

            }

        }

    });

});