document.addEventListener("DOMContentLoaded", function () {
    const langSwitcher = document.getElementById("lang-switcher");
    const htmlElement = document.documentElement;
    const mobileToggle = document.getElementById("mobileToggle");
    const navLinks = document.getElementById("navLinks");

    // 1. MOBILE MENU TOGGLE
    mobileToggle.addEventListener("click", function () {
        mobileToggle.classList.toggle("active");
        navLinks.classList.toggle("active");
    });

    // إغلاق القائمة تلقائياً عند الضغط على أي رابط لتسهيل التصفح
    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            mobileToggle.classList.remove("active");
            navLinks.classList.remove("active");
        });
    });

    // 2. LANGUAGE SWITCHER LOGIC
    langSwitcher.addEventListener("click", function () {
        if (htmlElement.getAttribute("dir") === "ltr") {
            htmlElement.setAttribute("dir", "rtl");
            htmlElement.setAttribute("lang", "ar");
            langSwitcher.textContent = "English";
        } else {
            htmlElement.setAttribute("dir", "ltr");
            htmlElement.setAttribute("lang", "en");
            langSwitcher.textContent = "عربي";
        }
    });

    // 3. GOOGLE SHEET FORM SUBMISSION
    const googleSheetScriptUrl = "https://script.google.com/macros/s/AKfycbwuxcHI3kA9xh-xKO6-shJZJ1haOfsMSjWgOpdFnw9a7v_CEgN0RuPA1AWs2hR4kXVUYQ/exec"; 
    const enrollmentForm = document.getElementById("enrollmentForm");
    const feedbackPopup = document.getElementById("feedbackPopup");
    const popupMessage = document.getElementById("popupMessage");

    const inputs = enrollmentForm.querySelectorAll("input");
    inputs[0].setAttribute("name", "ParentName");
    inputs[1].setAttribute("name", "WhatsApp");
    inputs[2].setAttribute("name", "ChildAge");

    enrollmentForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const submitBtn = enrollmentForm.querySelector(".submit-btn");
        const currentLang = htmlElement.getAttribute("lang");
        
        submitBtn.disabled = true;
        submitBtn.style.opacity = "0.6";
        submitBtn.textContent = currentLang === "ar" ? "جاري الإرسال..." : "Submitting...";

        const formData = new FormData(enrollmentForm);

        fetch(googleSheetScriptUrl, {
            method: "POST",
            body: formData
        })
        .then(response => {
            submitBtn.disabled = false;
            submitBtn.style.opacity = "1";
            submitBtn.textContent = currentLang === "ar" ? "إرسال الطلب" : "Submit Request";
            
            if (currentLang === "ar") {
                popupMessage.textContent = "شكراً لك! تم تسجيل بياناتك في مجتمع بنيان بنجاح. ✨";
            } else {
                popupMessage.textContent = "Thank you! Your information has been successfully recorded. ✨";
            }

            feedbackPopup.classList.add("show");
            enrollmentForm.reset();

            setTimeout(() => {
                feedbackPopup.classList.remove("show");
            }, 3000);
        })
        .catch(error => {
            submitBtn.disabled = false;
            submitBtn.style.opacity = "1";
            popupMessage.textContent = "Error please try again /  خطأ حاول مرة أخرى";
            feedbackPopup.classList.add("show");
            setTimeout(() => { feedbackPopup.classList.remove("show"); }, 3000);
        });
    });

    // 4. AUTOMATIC HERO SLIDESHOW
    const slides = document.querySelectorAll(".hero-slide");
    let currentSlideIndex = 0;
    setInterval(() => {
        slides[currentSlideIndex].classList.remove("active");
        currentSlideIndex = (currentSlideIndex + 1) % slides.length;
        slides[currentSlideIndex].classList.add("active");
    }, 5000);

    // 5. INFINITE AUTOMATIC GALLERY SCROLL
    const track = document.getElementById("galleryTrack");
    const cards = Array.from(track.children);

    cards.forEach(card => {
        const clone = card.cloneNode(true);
        track.appendChild(clone);
    });

    let scrollSpeedSetting = 1; 
    let currentXPosition = 0;
    let userIsInteracting = false;

    function runInfiniteScrollLoop() {
        if (!userIsInteracting) {
            currentXPosition -= scrollSpeedSetting;
            const halfWidthOfTrack = track.scrollWidth / 2;
            if (Math.abs(currentXPosition) >= halfWidthOfTrack) {
                currentXPosition = 0;
            }
            track.style.transform = `translateX(${currentXPosition}px)`;
        }
        requestAnimationFrame(runInfiniteScrollLoop);
    }

    requestAnimationFrame(runInfiniteScrollLoop);
    track.addEventListener("mouseenter", () => userIsInteracting = true);
    track.addEventListener("mouseleave", () => userIsInteracting = false);
    track.addEventListener("touchstart", () => userIsInteracting = true);
    track.addEventListener("touchend", () => userIsInteracting = false);
});