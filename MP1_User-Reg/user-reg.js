const form = document.getElementById("registrationForm");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");

const usernameError = document.getElementById("usernameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const successMsg = document.getElementById("successMsg");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    usernameError.textContent = "";
    emailError.textContent = "";
    passwordError.textContent = "";
    successMsg.textContent = "";

    try {
        if (username.value.trim() === "") {
            throw { field: "username", message: "Username is required." };
        }

        if (email.value.trim() === "") {
            throw { field: "email", message: "Email is required." };
        }
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email.value)) {
            throw { field: "email", message: "Invalid email format." };
        }

        if (password.value.trim() === "") {
            throw { field: "password", message: "Password is required." };
        }

        successMsg.textContent = " Registration successful!";
        form.reset();
    } catch (error) {
        if (error.field === "username") usernameError.textContent = error.message;
        if (error.field === "email") emailError.textContent = error.message;
        if (error.field === "password") passwordError.textContent = error.message;
    }
});