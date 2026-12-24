
const form = document.getElementById("nameForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("username").value.trim();

    const greeting = document.getElementById("greeting");

    if (name === "") {
        greeting.textContent = "Please enter your name!";
        return;
    }

    greeting.textContent = "Hello, " + name + "!";

});
