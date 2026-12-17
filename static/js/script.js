document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("loginForm");
    const password = document.getElementById("password");
    const toggle = document.getElementById("togglePassword");
    const message = document.getElementById("loginMessage");

    // Show / Hide Password
    if (toggle) {
        toggle.addEventListener("click", function () {

            if (password.type === "password") {
                password.type = "text";
                toggle.textContent = "Hide";
            } else {
                password.type = "password";
                toggle.textContent = "Show";
            }

        });
    }

    // Login
    if (form) {
        form.addEventListener("submit", function (event) {

            event.preventDefault();

            const email = document.getElementById("email").value.trim();
            const enteredPassword = password.value;

            if (
                email === "admin@shopsense.ai" &&
                enteredPassword === "admin123"
            ) {

                message.style.color = "#20a46b";
                message.textContent = "Login successful! Opening dashboard...";

                setTimeout(function () {
                    window.location.href = "/dashboard";
                }, 1000);

            } else {

                message.style.color = "red";
                message.textContent = "Invalid email or password.";

            }

        });
    }

});