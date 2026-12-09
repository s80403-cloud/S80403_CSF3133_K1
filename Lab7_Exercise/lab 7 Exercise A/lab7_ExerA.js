/* ==========================================
   1. Automatic Slideshow
   ========================================== */
let slideIndex = 0;

function showSlides() {
    // Select all elements with class "slide"
    const slides = document.getElementsByClassName("slide");

    // Hide all slides first
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    // Increment index and loop back to 1 if past the last slide
    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    // Display the current slide (0-based index)
    if (slides.length > 0) {
        slides[slideIndex - 1].style.display = "block";
    }

    // Schedule next slide transition every 3 seconds (pass function reference)
    setTimeout(showSlides, 3000);
}

// Start the slideshow on page load
showSlides();

/* ==========================================
   2. Volunteer Registration Progress Bar
   ========================================== */
let progress = 0;
const bar = document.getElementById("bar");
const joinBtn = document.getElementById("join");
const resetBtn = document.getElementById("reset");
const statusMsg = document.getElementById("status-msg");

// Increase progress by 10% on each Join click up to 100%
joinBtn.addEventListener("click", function () {
    if (progress < 100) {
        progress += 10;
        bar.style.width = progress + "%";
        bar.textContent = progress + "%";

        // Lock registration once 100% is reached
        if (progress === 100) {
            statusMsg.textContent = "Registration full!";
            joinBtn.disabled = true;
        }
    }
});

// Reset progress back to 0% and re-enable Join button
resetBtn.addEventListener("click", function () {
    progress = 0;
    bar.style.width = "0%";
    bar.textContent = "0%";
    statusMsg.textContent = "";
    joinBtn.disabled = false;
});

/* ==========================================
   3. Collapsible FAQ Section (Independent Toggles)
   ========================================== */
const collapsibles = document.querySelectorAll(".collapsible");

collapsibles.forEach(function (btn) {
    btn.addEventListener("click", function () {
        // Target the answer panel immediately following the clicked button
        const panel = this.nextElementSibling;

        // Toggle visibility independently for each FAQ item
        if (panel.style.display === "block") {
            panel.style.display = "none";
        } else {
            panel.style.display = "block";
        }
    });
});