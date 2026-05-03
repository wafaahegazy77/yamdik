// intialization plugins
$(document).ready(function () {

    //animation icon toggler of navbar
    $(`.navbar-toggler`).click(function() {
        $(`.navbar-toggler`).toggleClass(`active`);
    });

    //Wow intit
    wow = new WOW({
        boxClass: 'wow',
        animateClass: 'animated',
        offset: 200,
        mobile: true,
        live: false
    });
    wow.init();

    //fancybox
    $("[data-fancybox]").fancybox({
        selector: '[data-fancybox="images"]',
        // loop: true
    });

    //  loader 
    // $(window).on("load", function() {
    //     $("#preloader").addClass("isdone");
    // });

});

// Swiper
$(document).ready(function () {

    //////////////////// Swiper  ////////////////////
    // var swiper = new Swiper(' .swiper-container', {
    //     // loop: true,
    //     speed: 900,
    //     slidesPerView: 1,
    //     spaceBetween: 15,
    //     // autoplay: {
    //     //     delay: 2500,
    //     // },
    //     //In Tabs
    //     // observer: true,
    //     // observeParents: true,
    //     navigation: {
    //         nextEl: '.swiper-button-next',
    //         prevEl: '.swiper-button-prev',
    //     },
    //     pagination: {
    //         el: '.swiper-pagination',
    //         clickable: true
    //     },
    //     breakpoints: {
    //         640: {
    //             slidesPerView: 2,
    //             spaceBetween: 20,
    //         },
    //         768: {
    //             slidesPerView: 3,
    //             spaceBetween: 20,
    //         },
    //         1024: {
    //             slidesPerView: 5,
    //             spaceBetween: 20,
    //             // Prevent swiper in lg screens
    //             // allowTouchMove: false,
    //             // preventClicks: false
    //         },
    //     }
    // });

});


// GSAP 
$(document).ready(function () {

    gsap.registerPlugin(ScrollTrigger);

    const nav = document.querySelector(".navbar");

    function getNavHeight() {
        return nav.offsetHeight;
    }

    // Fixed navbar
    ScrollTrigger.create({
        start: "top -80",
        onEnter: () => nav.classList.add("fixed"),
        onLeaveBack: () => nav.classList.remove("fixed")
    });

    const sections = gsap.utils.toArray("section, header");

    // Global tracker
    ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: () => {

            let currentSection = null;
            let minDistance = Infinity;

            sections.forEach(section => {
                const rect = section.getBoundingClientRect();
                const distance = Math.abs(rect.top - getNavHeight());

                if (rect.top <= getNavHeight() + 50 && distance < minDistance) {
                    minDistance = distance;
                    currentSection = section;
                }
            });

            if (!currentSection) return;

            const id = currentSection.getAttribute("id");
            const link = document.querySelector(`.nav-link[href="#${id}"]`);
            if (!link) return;

            setActive(link);
        }
    });

    function setActive(activeLink) {
        document.querySelectorAll(".nav-link").forEach(link => {
            link.classList.remove("active");
        });
        activeLink.classList.add("active");
    }

    // ================= GSAP SYSTEM =================

    gsap.registerPlugin(ScrollTrigger);

    // global config (optional but important)
    ScrollTrigger.defaults({
        start: "top 85%",
        toggleActions: "play none none none"
    });


    // ================= REVEAL =================
    gsap.utils.toArray(".gs-reveal").forEach(el => {

        gsap.set(el, { autoAlpha: 0 });

        const y = el.dataset.y || 40;
        const duration = el.dataset.duration || 0.8;

        gsap.fromTo(el,
            { y: y, autoAlpha: 0 },
            {
                y: 0,
                autoAlpha: 1,
                duration: duration,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: el
                }
            }
        );

    });

    // ================= STAGGER =================
    gsap.utils.toArray(".gs-stagger").forEach(group => {

        const stagger = group.dataset.stagger || 0.1;

        gsap.from(group.children, {
            y: 50,
            autoAlpha: 0,
            duration: 0.7,
            ease: "power3.out",
            stagger: stagger,
            scrollTrigger: {
                trigger: group
            }
        });

    });


    // ================= SCALE =================
    gsap.utils.toArray(".gs-scale").forEach(el => {

        gsap.from(el, {
            scale: 0.85,
            autoAlpha: 0,
            duration: 0.5,
            ease: "back.out(1.7)",
            scrollTrigger: {
                trigger: el
            }
        });

    });


    // ================= IMAGE ZOOM =================
    gsap.utils.toArray(".gs-img").forEach(img => {

        gsap.from(img, {
            scale: 1.15,
            autoAlpha: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: img
            }
        });

    });


    // ================= PARALLAX =================
    gsap.utils.toArray("[data-parallax]").forEach(el => {

        const y = el.dataset.parallax;

        gsap.from(el, {
            y: y,
            ease: "none",
            scrollTrigger: {
                trigger: el.closest("section"),
                start: "top bottom",
                end: "bottom top",
                scrub: 1
            }
        });

    });


    gsap.utils.toArray(".gs-rotate-slow").forEach(el => {
        gsap.to(el, {
            rotate: 360,
            duration: 40,
            ease: "none",
            repeat: -1
        });
    });

    gsap.utils.toArray(".gs-hero-img").forEach(img => {

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: img,
                start: "top 85%"
            }
        });

        // enter
        tl.from(img, {
            y: 100,
            scale: 0.8,
            autoAlpha: 0,
            rotate: -8,
            duration: 1.2,
            ease: "power4.out"
        });

        // floating subtle loop
        gsap.to(img, {
            y: 20,
            duration: 2.5,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1
        });

    });

    
    gsap.utils.toArray(".gs-reveal-strong").forEach(el => {
        gsap.from(el, {
            y: 100,
            autoAlpha: 0,
            duration: 1,
            ease: "power4.out",
            scrollTrigger: {
                trigger: el
            }
        });
    });

    gsap.utils.toArray(".gs-stagger-advanced").forEach(group => {

        const items = group.querySelectorAll(".gs-item");

        gsap.from(items, {
            y: 60,
            autoAlpha: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: {
                each: 0.12,
                from: "start"
            },
            scrollTrigger: {
                trigger: group
            }
        });

    });

    gsap.utils.toArray(".gs-icon-pop").forEach(el => {

        gsap.from(el, {
            scale: 0,
            rotate: -30,
            autoAlpha: 0,
            duration: 0.5,
            ease: "back.out(2.5)",
            scrollTrigger: {
                trigger: el
            }
        });

    });

    gsap.utils.toArray(".gs-img-reveal").forEach(img => {

        gsap.from(img, {
            x: 100,
            autoAlpha: 0,
            scale: 0.9,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: img
            }
        });

    });

    gsap.utils.toArray(".gs-steps").forEach(group => {

        const steps = group.querySelectorAll(".gs-step");

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: group
            }
        });

        tl.from(steps, {
            y: 100,
            autoAlpha: 0,
            scale: 0.9,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.2
        });

    });
    gsap.utils.toArray(".gs-step-img").forEach(img => {

        gsap.from(img, {
            y: 60,
            autoAlpha: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
                trigger: img
            }
        });

    });

    gsap.utils.toArray(".gs-step").forEach(card => {

        card.addEventListener("mouseenter", () => {
            gsap.to(card, {
                y: -10,
                scale: 1.03,
                duration: 0.3,
                ease: "power2.out"
            });
        });

        card.addEventListener("mouseleave", () => {
            gsap.to(card, {
                y: 0,
                scale: 1,
                duration: 0.3
            });
        });

    });

    gsap.utils.toArray(".gs-float").forEach(el => {

        gsap.to(el, {
            y: 30,
            x: 20,
            duration: 4,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1
        });

    });




    
});