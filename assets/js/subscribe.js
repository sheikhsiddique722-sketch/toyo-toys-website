document.addEventListener("DOMContentLoaded", function() {

    const form = document.getElementById("subscribeForm");

    form.addEventListener("submit", function(e) {

        e.preventDefault(); // stop page reload

        const email = document.getElementById("emailInput").value.trim();

        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/;

        // Validation
        if (email === "") {
            alert("Please enter your email.");
            return;
        }

        if (!email.match(emailPattern)) {
            alert("Please enter a valid email address.");
            return;
        }

        // Show Premium Modal
        const modalElement = document.getElementById("subscribeModal");
        const modal = new bootstrap.Modal(modalElement);
        modal.show();

        // Clear form
        form.reset();
    });

});