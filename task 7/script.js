function showMessage(message) {
    alert(message);
}
const contactForm = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const messageError = document.getElementById("messageError");
const successMessage = document.getElementById("successMessage");
contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    successMessage.classList.add("d-none");
    let isValid = true;
    const name = nameInput.value.trim();
    if (name === "") {
        nameError.textContent = "Please enter your name.";
        isValid = false;
    } else if (name.length < 3) {
        nameError.textContent =
            "Name must contain at least 3 characters.";
        isValid = false;
    }
    const email = emailInput.value.trim();
    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "") {
        emailError.textContent =
            "Please enter your email.";
        isValid = false;
    } else if (!emailPattern.test(email)) {
        emailError.textContent =
            "Please enter a valid email address.";
        isValid = false;
    }
    const message = messageInput.value.trim();
    if (message === "") {
        messageError.textContent =
            "Please enter your message.";
        isValid = false;
    } else if (message.length < 10) {
        messageError.textContent =
            "Message must contain at least 10 characters.";

        isValid = false;
    }
    if (isValid) {
        successMessage.classList.remove("d-none");
        contactForm.reset();
        setTimeout(function () {
            successMessage.classList.add("d-none");
        }, 5000);
    }
});