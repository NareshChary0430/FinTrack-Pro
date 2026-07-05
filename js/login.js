console.log('login.js loaded');


const loginForm = document.getElementById("loginForm");

const emailInput = document.getElementById("email");

const passwordInput = document.getElementById("password");

const message = document.getElementById("message");


loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const email = emailInput.value.trim().toLowerCase();
    
    const password = passwordInput.value;

    if(email === "" || password === "") {

        message.textContent = "Please fill in all fields.";

        return;

    }
    // Read users from localStorage

    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Check if the user exists and the password matches

    const user = users.find(user=> user.email === email && user.password === password);

    
    if(!user){
        showMessage("Invalid email or password.", "error");
        return;
    }

    // Login successful, redirect to dashboard

    localStorage.setItem("currentUser", JSON.stringify(user));

    showMessage("Login Successful...", "green");

    loginForm.reset();

    setTimeout(function () {

        window.location.href = "dashboard.html";

    }, 1500);

});



// show message function

function showMessage(text, color) {

    message.textContent = text;

    message.style.color = color;

    message.style.fontWeight = "600";

    message.style.textAlign = "center";

    message.style.marginBottom = "15px";

}