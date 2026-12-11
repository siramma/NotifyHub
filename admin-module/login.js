
document.addEventListener("DOMContentLoaded", function () {

    const loginForm = document.getElementById("loginForm");

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        const error = document.getElementById("loginError");

        if (
            email === "admin@notifyhub.com" &&
            password === "admin123"
        ) {

            sessionStorage.setItem("notifyhubAdmin", "true");

            window.location.href = "./dashboard.html";

        } else {

            error.textContent = "Invalid email or password!";

        }

    });

});
