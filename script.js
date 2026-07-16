// REGISTER
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        const user = {
            name: name,
            email: email,
            password: password
        };

        localStorage.setItem("user", JSON.stringify(user));

        document.getElementById("registerMessage").innerText =
            "Registration successful!";

        setTimeout(() => {
            window.location.href = "index.html";
        }, 1000);
    });
}


// LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;

        const storedUser = JSON.parse(localStorage.getItem("user"));

        if (!storedUser) {
            document.getElementById("loginMessage").innerText =
                "User not registered!";
            return;
        }

        if (
            email === storedUser.email &&
            password === storedUser.password
        ) {
            localStorage.setItem("isLoggedIn", "true");

            window.location.href = "dashboard.html";
        } else {
            document.getElementById("loginMessage").innerText =
                "Invalid email or password!";
        }
    });
}


// SECURED PAGE
if (window.location.pathname.includes("dashboard.html")) {

    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (isLoggedIn !== "true") {
        window.location.href = "index.html";
    }

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (storedUser) {
        document.getElementById("welcomeMessage").innerText =
            `Hello, ${storedUser.name}! You are successfully logged in.`;
    }
}


// LOGOUT
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
        localStorage.removeItem("isLoggedIn");

        window.location.href = "index.html";
    });
}