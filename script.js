let email = document.getElementById("email");
let password = document.getElementById("password");

let emailError = document.getElementById("emailError");
let passwordError = document.getElementById("passwordError");
let success = document.getElementById("success");

email.addEventListener("input", function () {

    if (
        email.value.length > 3 &&
        email.value.includes("@") &&
        email.value.includes(".")
    ) {
        emailError.style.display = "none";
    } else {
        emailError.style.display = "block";
    }

    check();
});

password.addEventListener("input", function () {

    if (password.value.length > 8) {
        passwordError.style.display = "none";
    } else {
        passwordError.style.display = "block";
    }

    check();
});

function check() {

    let emailCorrect =
        email.value.length > 3 &&
        email.value.includes("@") &&
        email.value.includes(".");

    let passwordCorrect = password.value.length > 8;

    if (emailCorrect && passwordCorrect) {
        success.style.display = "block";
    } else {
        success.style.display = "none";
    }
}

document.getElementById("form").addEventListener("submit", function (e) {

    e.preventDefault();

    let emailCorrect =
        email.value.length > 3 &&
        email.value.includes("@") &&
        email.value.includes(".");

    let passwordCorrect = password.value.length > 8;

    if (emailCorrect && passwordCorrect) {

        let answer = confirm("Do you want to submit?");

        if (answer) {
            alert("Successful signup!");
        } else {
            email.value = "";
            password.value = "";

            emailError.style.display = "block";
            passwordError.style.display = "block";
            success.style.display = "none";
        }

    } else {
        alert("Please enter valid details");
    }
});