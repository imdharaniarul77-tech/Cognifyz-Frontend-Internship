const form = document.getElementById("registrationForm");
const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const subject = document.getElementById("subject");
const message = document.getElementById("message");
const terms = document.getElementById("terms");
const successMessage = document.getElementById("successMessage");
const charCount = document.getElementById("charCount");
message.addEventListener("input", function () {
    charCount.textContent = message.value.length;
});
function validateName() {
    const value = fullName.value.trim();
    const error = document.getElementById("nameError");
    if (value === "") {
        showError(
            fullName,
            error,
            "Please enter your full name."
        );
        return false;
    }
    if (value.length < 3) {
        showError(
            fullName,
            error,
            "Name must contain at least 3 characters."
        );
        return false;
    }
    if (!/^[a-zA-Z\s]+$/.test(value)) {
        showError(
            fullName,
            error,
            "Name should contain letters only."
        );
        return false;
    }
    showSuccess(fullName, error);
    return true;
}
function validateEmail() {
    const value = email.value.trim();
    const error = document.getElementById("emailError");
    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (value === "") {
        showError(
            email,
            error,
            "Please enter your email address."
        );
        return false;
    }
    if (!emailPattern.test(value)) {
        showError(
            email,
            error,
            "Please enter a valid email address."
        );
        return false;
    }
    showSuccess(email, error);
    return true;
}
function validatePhone() {
    const value = phone.value.trim();
    const error = document.getElementById("phoneError");
    if (value === "") {
        showError(
            phone,
            error,
            "Please enter your phone number."
        );
        return false;
    }
    if (!/^\d{10}$/.test(value)) {
        showError(
            phone,
            error,
            "Phone number must contain exactly 10 digits."
        );
        return false;
    }
    showSuccess(phone, error);
    return true;
}
function validatePassword() {
    const value = password.value;
    const error = document.getElementById("passwordError");
    if (value === "") {
        showError(
            password,
            error,
            "Please enter a password."
        );
        return false;
    }
    if (value.length < 8) {
        showError(
            password,
            error,
            "Password must contain at least 8 characters."
        );
        return false;
    }
    showSuccess(password, error);
    return true;
}
function validateConfirmPassword() {
    const value = confirmPassword.value;
    const error = document.getElementById("confirmPasswordError");
    if (value === "") {
        showError(
            confirmPassword,
            error,
            "Please confirm your password."
        );
        return false;
    }
    if (value !== password.value) {
        showError(
            confirmPassword,
            error,
            "Passwords do not match."
        );
        return false;
    }
    showSuccess(confirmPassword, error);
    return true;
}
function validateSubject() {
    const error = document.getElementById("subjectError");
    if (subject.value === "") {
        showError(
            subject,
            error,
            "Please select a subject."
        );
        return false;
    }
    showSuccess(subject, error);
    return true;
}
function validateMessage() {
    const value = message.value.trim();
    const error = document.getElementById("messageError");
    if (value === "") {
        showError(
            message,
            error,
            "Please enter your message."
        );
        return false;
    }
    if (value.length < 10) {
        showError(
            message,
            error,
            "Message must contain at least 10 characters."
        );
        return false;
    }
    if (value.length > 200) {
        showError(
            message,
            error,
            "Message cannot exceed 200 characters."
        );
        return false;
    }
    showSuccess(message, error);
    return true;
}
function validateTerms() {
    const error =
        document.getElementById("termsError");
    if (!terms.checked) {
        error.textContent =
            "You must agree to the terms and conditions.";
        return false;
    }
    error.textContent = "";
    return true;
}
function showError(input, errorElement, message) {
    input.classList.add("error");
    input.classList.remove("valid");
    errorElement.textContent = message;
}
function showSuccess(input, errorElement) {
    input.classList.remove("error");
    input.classList.add("valid");
    errorElement.textContent = "";
}
form.addEventListener("submit", function (event) {
    event.preventDefault();
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPhoneValid = validatePhone();
    const isPasswordValid = validatePassword();
    const isConfirmPasswordValid =
        validateConfirmPassword();
    const isSubjectValid = validateSubject();
    const isMessageValid = validateMessage();
    const isTermsValid = validateTerms();
    const isFormValid =
        isNameValid &&
        isEmailValid &&
        isPhoneValid &&
        isPasswordValid &&
        isConfirmPasswordValid &&
        isSubjectValid &&
        isMessageValid &&
        isTermsValid;
    if (isFormValid) {
        successMessage.classList.remove("hidden");
        successMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
        form.reset();
        const inputs =
            form.querySelectorAll(
                "input, textarea, select"
            );
        inputs.forEach(function (input) {
            input.classList.remove("valid");
        });
        charCount.textContent = "0";
    } else {
        successMessage.classList.add("hidden");
        const firstError =
            form.querySelector(".error");
        if (firstError) {
            firstError.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
            firstError.focus();
        }
    }
});
fullName.addEventListener("blur", validateName);
email.addEventListener("blur", validateEmail);
phone.addEventListener("blur", validatePhone);
password.addEventListener("blur", validatePassword);
confirmPassword.addEventListener(
    "blur",
    validateConfirmPassword
);
subject.addEventListener("change", validateSubject);
message.addEventListener("blur", validateMessage);
terms.addEventListener("change", validateTerms);
confirmPassword.addEventListener(
    "input",
    function () {
        if (confirmPassword.value !== "") {
            validateConfirmPassword();
        }
    }
);