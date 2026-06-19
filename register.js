document.getElementById("registerForm").addEventListener("submit", function(e){

    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    const message = document.getElementById("message");

    // Check password match
    if(password !== confirmPassword){
        message.style.color = "red";
        message.textContent = "Passwords do not match!";
        return;
    }

    // Fake registration (frontend only for now)
    message.style.color = "green";
    message.textContent = "Account created successfully! Redirecting to login...";

    // Save simple data (temporary demo only)
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userName", name);

    setTimeout(() => {
        window.location.href = "login.html";
    }, 2000);

});