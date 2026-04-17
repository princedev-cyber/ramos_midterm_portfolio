// 1. Button click event
function downloadCV() {
    alert("Downloading CV...");
}

// 2. Form validation
function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if (name === "" || email === "") {
        alert("Please fill out all fields!");
        return false;
    }

    alert("Message sent!");
    return true;
}

// 3. Show alert on load (extra interactivity)
window.onload = function() {
    console.log("Portfolio Loaded Successfully");
};