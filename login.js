document.getElementById("loginForm").addEventListener("submit", function(e){

    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    // Fake login system (for now)
    if(email === "admin@carhub.com" && password === "1234"){

        message.style.color = "green";
        message.textContent = "Login successful! Redirecting...";

        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 1500);

    } else {

        message.style.color = "red";
        message.textContent = "Invalid email or password";

    }

});