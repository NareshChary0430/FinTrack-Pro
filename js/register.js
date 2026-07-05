const registerForm = document.getElementById("registerForm");

const nameInput = document.getElementById("name");

const emailInput = document.getElementById("email");

const passwordInput = document.getElementById("password");

const confirmPasswordInput = document.getElementById("confirmPassword");

const message = document.getElementById("message");

console.log("register.js loaded successfully");




registerForm.addEventListener("submit", function (event) {

  event.preventDefault();

  console.log("Form submitted");

  const name = nameInput.value.trim();

  const email = emailInput.value.trim().toLowerCase();

  const password = passwordInput.value;

  const confirmPassword = confirmPasswordInput.value;


  if(name === "" || email === "" || password === "" || confirmPassword === "") {

    message.textContent = "Please fill in all fields.";

    return;

  }

    if(password !== confirmPassword) {

        showMessage("Passwords do not match.", "error");

        return;

    }

    if(password.length < 6) {

        showMessage("Password must be at least 6 characters long.", "error");

        return;

    }



    let users = JSON.parse(localStorage.getItem("users")) || [];

    // check if user already exists

    const userExists = users.find(function (user) {

        return user.email === email;

    });

    if(userExists) {

        showMessage("User already exists. Please log in.", "error");

        return;

    }



    // create User object


    const newUser = {

        id: Date.now(),

        name: name,

        email: email,
        
        password: password

    };



    // save User

    users.push(newUser);
    
    localStorage.setItem("users", JSON.stringify(users));

    showMessage("Registration successful! You can now log in.", "success");



    // Redirect to login page after a short delay

    setTimeout(function () {

        window.location.href = "index.html";

    }, 2000);

});


function showMessage(text, color) {

    message.textContent = text;

    message.style.color = color;

    message.style.marginBottom = "15px";

    message.style.fontWeight = "600";

}