function showAlert() {
    alert("Hello! This is a dynamic feature.");
}

document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("feedbackForm");
    const greeting = document.getElementById("greeting");
    const storedName = localStorage.getItem("username");
    
    if (storedName) {
        greeting.textContent = `Welcome back, ${storedName}!`;
    }

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        const name = document.getElementById("username").value;
        localStorage.setItem("username", name);
        greeting.textContent = `Thanks, ${name}! Your response has been recorded.`;
    });
});
