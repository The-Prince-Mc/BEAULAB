document.addEventListener("DOMContentLoaded", () => {
    const enterBtn = document.getElementById("enterBtn");
    const welcome = document.getElementById("welcome");
    const mainPage = document.getElementById("main-page");
    const starsContainer = document.getElementById("stars");

    // 1. WELCOME SCREEN TRANSITION
    if (enterBtn && welcome && mainPage) {
        enterBtn.addEventListener("click", () => {
            welcome.classList.add("fade-out");
            setTimeout(() => {
                welcome.style.display = "none";
                mainPage.style.display = "flex"; // Diubah ke flex agar sejalan dengan CSS core
                requestAnimationFrame(() => {
                    mainPage.classList.add("fade-in");
                });
                window.scrollTo({ top: 0, behavior: "smooth" });
                setTimeout(revealSections, 100);
            }, 800);
        });
    }

    // 2. SCROLL REVEAL ANIMATION
    const reveals = document.querySelectorAll(".reveal");
    function revealSections() {
        const trigger = window.innerHeight * 0.85;
        reveals.forEach(section => {
            const top = section.getBoundingClientRect().top;
            if (top < trigger) {
                section.classList.add("active");
            }
        });
    }
    window.addEventListener("scroll", revealSections);
    revealSections();

    // 3. BACKGROUND STARS GENERATOR
    if (starsContainer) {
        const starCount = 26;
        for (let i = 0; i < starCount; i++) {
            const star = document.createElement("div");
            star.classList.add("star");
            const size = Math.random() * 5 + 10;
            star.style.width = size + "px";
            star.style.height = size + "px";
            star.style.left = Math.random() * 100 + "%";
            star.style.top = Math.random() * 100 + "%";
            star.style.animationDuration = (Math.random() * 3 + 4) + "s";
            star.style.animationDelay = (Math.random() * 2) + "s";
            starsContainer.appendChild(star);
        }
    }

    // 4. DARK MODE THEME TOGGLE WITH LIQUID CURTAIN
    const themeToggle = document.getElementById("themeToggle");
    const liquidCurtain = document.getElementById("liquidCurtain");
    
    if (themeToggle && liquidCurtain) {
        const icon = themeToggle.querySelector("i");
        const savedTheme = localStorage.getItem("theme");
        
        if (savedTheme === "dark") {
            document.body.classList.add("dark-mode");
            if (icon) icon.className = "fas fa-sun";
        }
        
        themeToggle.addEventListener("click", () => {
            if (liquidCurtain.classList.contains("flow")) return;
            const isCurrentlyDark = document.body.classList.contains("dark-mode");
            
            liquidCurtain.style.background = isCurrentlyDark ? "#f6f1e7" : "#13100e";
            liquidCurtain.classList.add("flow");
            
            setTimeout(() => {
                document.body.classList.toggle("dark-mode");
                const isDark = document.body.classList.contains("dark-mode");
                if (isDark) {
                    if (icon) icon.className = "fas fa-sun";
                    localStorage.setItem("theme", "dark");
                } else {
                    if (icon) icon.className = "fas fa-moon";
                    localStorage.setItem("theme", "light");
                }
            }, 450); 

            setTimeout(() => {
                liquidCurtain.classList.remove("flow");
            }, 1000);
        });

        themeToggle.addEventListener("mouseenter", () => {
            themeToggle.style.transform = "scale3d(1.1, 1.1, 1) rotate(15deg)";
        });
        themeToggle.addEventListener("mouseleave", () => {
            themeToggle.style.transform = "translate3d(0,0,0)";
        });
    }

    // 5. INISIALISASI NESTED SWIPER (SLIDER ANAK DI DALAM KARTU)
    const nestedSwipers = new Swiper('.portfolio-nested-swiper', {
        loop: true,
        nested: true,
        speed: 1000,
        autoplay: {
            delay: 2500,
            disableOnInteraction: false,
        },
        slidesPerView: 1,
        spaceBetween: 0,
    });

    // 6. INISIALISASI MAIN SWIPER (SLIDER INDUK KATEGORI PORTFOLIO)
    const mainSwiper = new Swiper('.portfolio-main-swiper', {
        loop: true,
        speed: 800,
        navigation: {
            nextEl: '.next-btn',
            prevEl: '.prev-btn',
        },
        slidesPerView: 1,
        spaceBetween: 15,
        breakpoints: {
            768: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 25 }
        }
    });

    // 7. LIGHTBOX MODAL LOGIC FOR ZOOM & MANUAL SLIDE
    const lightbox = document.getElementById("portfolioLightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const closeBtn = document.querySelector(".lightbox-close");
    const prevBtn = document.querySelector(".lightbox-prev");
    const nextBtn = document.querySelector(".lightbox-next");
    const portfolioCards = document.querySelectorAll(".portfolio-card");

    let currentGallery = [];
    let currentIndex = 0;

    portfolioCards.forEach(card => {
        // Ambil semua gambar asli di dalam kartu kategori (abaikan duplikat swiper loop)
        const images = card.querySelectorAll(".swiper-slide:not(.swiper-slide-duplicate) img");
        const title = card.querySelector("h3").innerText;

        images.forEach((img, idx) => {
            img.addEventListener("click", () => {
                // Kumpulkan seluruh URL gambar dari kategori yang sama ke dalam array
                currentGallery = Array.from(images).map(i => i.src);
                currentIndex = idx;

                lightboxImg.src = currentGallery[currentIndex];
                lightboxCaption.innerText = title;

                lightbox.style.display = "flex";
                setTimeout(() => { lightbox.classList.add("active"); }, 10);
            });
        });
    });

    // Fungsi memperbarui gambar dengan efek fade singkat
    function updateLightboxImage() {
        if (currentGallery.length > 0) {
            lightboxImg.style.opacity = '0';
            setTimeout(() => {
                lightboxImg.src = currentGallery[currentIndex];
                lightboxImg.style.opacity = '1';
            }, 150);
        }
    }

    // Tombol Navigasi Manual Kiri (Previous)
    if (prevBtn) {
        prevBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            currentIndex = (currentIndex - 1 + currentGallery.length) % currentGallery.length;
            updateLightboxImage();
        });
    }

    // Tombol Navigasi Manual Kanan (Next)
    if (nextBtn) {
        nextBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            currentIndex = (currentIndex + 1) % currentGallery.length;
            updateLightboxImage();
        });
    }

    // Fungsi Menutup Lightbox
    function closeLightbox() {
        lightbox.classList.remove("active");
        setTimeout(() => { lightbox.style.display = "none"; }, 300);
    }

    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (lightbox) {
        lightbox.addEventListener("click", function (e) {
            if (e.target === lightbox) closeLightbox();
        });
    }
});