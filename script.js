function showAlert() {
    alert("Booking feature coming soon!");
}

// Form Submission
document.getElementById("bookingForm").addEventListener("submit", function(e) {
    e.preventDefault();
    document.getElementById("message").innerText = "Appointment Booked Successfully!";
});