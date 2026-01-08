window.onload = function () {
    let user = localStorage.getItem("username");
    if (user) {
        window.location.href = "dashboard.html";
    }
};

function loginUser() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let message = document.getElementById("message");

    if (username === "" || password === "") {
        message.style.color = "red";
        message.textContent = "All fields required!";
        return false;
    }

    if (username === "admin" && password === "1234") {
        localStorage.setItem("username", username);
        window.location.href = "dashboard.html";
    } else {
        message.style.color = "red";
        message.textContent = "Invalid Username or Password ❌";
    }

    return false;
}

function togglePassword() {
    let password = document.getElementById("password");
    password.type = password.type === "password" ? "text" : "password";
}

function toggleTheme() {
    document.body.classList.toggle("dark");
}
