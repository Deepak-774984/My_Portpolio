// ================= NAVIGATION + THEME =================
(function () {
    // Section switching
    document.querySelectorAll(".control").forEach(button => {
        button.addEventListener("click", function () {
            document.querySelector(".active-btn").classList.remove("active-btn");
            this.classList.add("active-btn");

            document.querySelector(".active").classList.remove("active");
            document.getElementById(this.dataset.id).classList.add("active");
        });
    });

    // Theme toggle
    document.querySelector(".theme-btn").addEventListener("click", () => {
        document.body.classList.toggle("light-mode");
    });
})();


// ================= EMAILJS =================

// Initialize EmailJS
(function () {
    emailjs.init("Gtnst9xypUqyaLJq6"); // your public key
})();

document.getElementById("contact-form").addEventListener("submit", function (e) {
    e.preventDefault();

    const status = document.getElementById("status-msg");
    status.innerHTML = "Sending...";
    status.style.color = "black";

    emailjs.sendForm("service_7749", "template_wh0fjc9", this)
        .then(() => {
            status.innerHTML = "✅ Message Sent Successfully!";
            status.style.color = "green";
            this.reset();
        })
        .catch((error) => {
            status.innerHTML = "❌ Failed to send message!";
            status.style.color = "red";
            console.error("EmailJS Error:", error);
        });
});
