document.addEventListener("DOMContentLoaded", () => {
    
    // =========================================
    // 1. AUTOMATIC SLIDESHOW
    // =========================================
    let slideIndex = 0;
    showSlides();

    function showSlides() {
        const slides = document.getElementsByClassName("mySlides");
        const dots = document.getElementsByClassName("dot");

        // Hide all slides
        for (let i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";
        }

        slideIndex++;
        if (slideIndex > slides.length) {
            slideIndex = 1;
        }

        // Remove active highlight from all dots
        for (let i = 0; i < dots.length; i++) {
            dots[i].className = dots[i].className.replace(" active", "");
        }

        // Display current slide and activate corresponding dot
        slides[slideIndex - 1].style.display = "block";
        dots[slideIndex - 1].className += " active";

        // Change image every 3.5 seconds
        setTimeout(showSlides, 3500);
    }

    // =========================================
    // 2. PROGRESS BAR ANIMATION
    // =========================================
    const progressBars = document.querySelectorAll(".progress-fill");
    const animateBtn = document.getElementById("animateSkillsBtn");

    function animateProgressBars() {
        progressBars.forEach(bar => {
            const targetWidth = bar.getAttribute("data-target");
            bar.style.width = targetWidth;
            bar.textContent = targetWidth;
        });
    }

    // Trigger automatically on page load after a brief delay
    setTimeout(animateProgressBars, 500);

    // Allow user to replay the animation via button click
    animateBtn.addEventListener("click", () => {
        progressBars.forEach(bar => {
            bar.style.width = "0%";
            bar.textContent = "0%";
        });
        setTimeout(animateProgressBars, 150);
    });

    // =========================================
    // 3. COLLAPSIBLE SECTION
    // =========================================
    const collapsibles = document.getElementsByClassName("collapsible");

    for (let i = 0; i < collapsibles.length; i++) {
        collapsibles[i].addEventListener("click", function () {
            this.classList.toggle("active");
            const content = this.nextElementSibling;

            if (content.style.maxHeight) {
                content.style.maxHeight = null;
            } else {
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    }

    // =========================================
    // 4. FORM SUBMISSION FEEDBACK
    // =========================================
    const loginForm = document.getElementById("loginForm");
    const formMessage = document.getElementById("formMessage");

    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const emailValue = document.getElementById("email").value;
        formMessage.textContent = `Welcome back, ${emailValue}!`;
        loginForm.reset();
    });

});