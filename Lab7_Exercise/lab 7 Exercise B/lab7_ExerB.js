/* ==========================================
   Form Completion Progress Bar (25% per field)
   ========================================== */

// Select all 4 required form fields
const formFields = [
    document.getElementById("fullname"),
    document.getElementById("email"),
    document.getElementById("phone"),
    document.getElementById("activity")
];

const progressBar = document.getElementById("form-bar");
const statusText = document.getElementById("progress-status");
const membershipForm = document.getElementById("membership-form");

// Function to recalculate completed fields and update the bar
function updateProgress() {
    let filledCount = 0;

    formFields.forEach(function (field) {
        if (field.value.trim() !== "") {
            filledCount++;
        }
    });

    // Each field contributes 25% (4 fields = 100%)
    const percentage = filledCount * 25;
    progressBar.style.width = percentage + "%";
    progressBar.textContent = percentage + "%";

    // Display "Ready to submit!" when all 4 fields are completed
    if (percentage === 100) {
        statusText.textContent = "Ready to submit!";
        statusText.classList.add("status-ready");
    } else {
        statusText.textContent = "Complete all 4 fields to unlock submission.";
        statusText.classList.remove("status-ready");
    }
}

// Listen for typing ("input") and dropdown changes ("change") on every field
formFields.forEach(function (field) {
    field.addEventListener("input", updateProgress);
    field.addEventListener("change", updateProgress);
});

// Handle form submission cleanly for demo purposes
membershipForm.addEventListener("submit", function (event) {
    event.preventDefault();
    alert("Thank you for joining KampusFit Club! Your membership form has been submitted.");
    membershipForm.reset();
    updateProgress();
});