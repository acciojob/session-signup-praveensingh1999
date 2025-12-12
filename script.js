document.getElementById("submit").addEventListener("click", function () {
    // Get values from input fields
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirm-password").value;

    // Check if passwords match
    if (password !== confirmPassword) {
        alert("Passwords do not match");
        return; // Exit the function if passwords do not match
    }

    // Store values in session storage
    sessionStorage.setItem("name", name);
    sessionStorage.setItem("email", email);
    sessionStorage.setItem("password", password);

    // Alert user of successful sign up
    alert("Sign up successful!");
});